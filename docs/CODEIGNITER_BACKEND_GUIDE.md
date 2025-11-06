# CodeIgniter 4 Backend Implementation Guide

This guide provides the complete backend structure and code examples for your Inventory POS System.

## Project Structure

\`\`\`
app/
├── Controllers/
│   ├── AuthController.php
│   ├── SalesController.php
│   ├── CustomersController.php
│   └── InventoryController.php
├── Models/
│   ├── UserModel.php
│   ├── SalesModel.php
│   ├── CustomersModel.php
│   └── ProductsModel.php
├── Filters/
│   └── JWTAuth.php
├── Config/
│   └── Routes.php
└── Entities/
    └── *

public/
tests/
writable/
\`\`\`

## Authentication Setup with JWT

### 1. Install JWT Library

\`\`\`bash
composer require firebase/php-jwt
\`\`\`

### 2. AuthController.php

\`\`\`php
<?php

namespace App\Controllers;

use App\Models\UserModel;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use CodeIgniter\API\ResponseTrait;

class AuthController extends BaseController
{
    use ResponseTrait;

    public function login()
    {
        $rules = [
            'email'    => 'required|valid_email',
            'password' => 'required|min_length[6]'
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors(), 400);
        }

        $userModel = new UserModel();
        $user = $userModel->where('email', $this->request->getVar('email'))->first();

        if (!$user || !password_verify($this->request->getVar('password'), $user['password'])) {
            return $this->fail('Invalid email or password', 401);
        }

        $token = $this->generateToken($user);

        return $this->respond([
            'success' => true,
            'message' => 'Login successful',
            'data'    => [
                'token' => $token,
                'user'  => [
                    'id'    => $user['id'],
                    'name'  => $user['name'],
                    'email' => $user['email'],
                    'role'  => $user['role']
                ]
            ]
        ]);
    }

    private function generateToken($user)
    {
        $key = getenv('JWT_SECRET') ?? 'your-secret-key';
        $payload = [
            'iss'   => 'inventory-pos',
            'sub'   => $user['id'],
            'email' => $user['email'],
            'role'  => $user['role'],
            'iat'   => time(),
            'exp'   => time() + (24 * 60 * 60) // 24 hours
        ];

        return JWT::encode($payload, $key, 'HS256');
    }
}
\`\`\`

### 3. JWTAuth Filter

\`\`\`php
<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Firebase\JWT\ExpiredException;
use Firebase\JWT\SignatureInvalidException;

class JWTAuth implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $header = $request->getHeader('Authorization');
        
        if (!$header) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => 'Missing Authorization header']);
        }

        $token = $this->extractToken($header);
        
        try {
            $key = getenv('JWT_SECRET') ?? 'your-secret-key';
            $decoded = JWT::decode($token, new Key($key, 'HS256'));
            
            // Store decoded token in request for use in controller
            $request->user = $decoded;
        } catch (ExpiredException $e) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => 'Token has expired']);
        } catch (SignatureInvalidException $e) {
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['success' => false, 'message' => 'Invalid token']);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
    }

    private function extractToken($header)
    {
        if (preg_match('/Bearer\s+(.*)$/i', $header, $matches)) {
            return $matches[1];
        }
        return null;
    }
}
\`\`\`

## Database Setup

### Users Table Migration

\`\`\`php
<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateUsersTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id'        => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'      => ['type' => 'VARCHAR', 'constraint' => 255],
            'email'     => ['type' => 'VARCHAR', 'constraint' => 255, 'unique' => true],
            'password'  => ['type' => 'VARCHAR', 'constraint' => 255],
            'role'      => ['type' => 'VARCHAR', 'constraint' => 50, 'default' => 'staff'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
        ]);

        $this->forge->addKey('id', false, true);
        $this->forge->createTable('users');
    }

    public function down()
    {
        $this->forge->dropTable('users');
    }
}
\`\`\`

### Customers Table Migration

\`\`\`php
<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateCustomersTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id'              => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'            => ['type' => 'VARCHAR', 'constraint' => 255],
            'email'           => ['type' => 'VARCHAR', 'constraint' => 255, 'unique' => true],
            'phone'           => ['type' => 'VARCHAR', 'constraint' => 20],
            'totalPurchases'  => ['type' => 'DECIMAL', 'constraint' => '10,2', 'default' => 0],
            'lastPurchase'    => ['type' => 'DATE', 'null' => true],
            'joinDate'        => ['type' => 'DATE'],
            'created_at'      => ['type' => 'DATETIME', 'null' => true],
            'updated_at'      => ['type' => 'DATETIME', 'null' => true],
        ]);

        $this->forge->addKey('id', false, true);
        $this->forge->createTable('customers');
    }

    public function down()
    {
        $this->forge->dropTable('customers');
    }
}
\`\`\`

### Products Table Migration

\`\`\`php
<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateProductsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id'             => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'sku'            => ['type' => 'VARCHAR', 'constraint' => 50, 'unique' => true],
            'name'           => ['type' => 'VARCHAR', 'constraint' => 255],
            'category'       => ['type' => 'VARCHAR', 'constraint' => 100],
            'quantity'       => ['type' => 'INT', 'constraint' => 11, 'default' => 0],
            'reorderLevel'   => ['type' => 'INT', 'constraint' => 11, 'default' => 0],
            'unitPrice'      => ['type' => 'DECIMAL', 'constraint' => '10,2'],
            'lastRestocked'  => ['type' => 'DATE'],
            'created_at'     => ['type' => 'DATETIME', 'null' => true],
            'updated_at'     => ['type' => 'DATETIME', 'null' => true],
        ]);

        $this->forge->addKey('id', false, true);
        $this->forge->addKey('sku');
        $this->forge->createTable('products');
    }

    public function down()
    {
        $this->forge->dropTable('products');
    }
}
\`\`\`

## Sample Controllers

### SalesController.php

\`\`\`php
<?php

namespace App\Controllers;

use App\Models\SalesModel;
use CodeIgniter\API\ResponseTrait;

class SalesController extends BaseController
{
    use ResponseTrait;
    protected $salesModel;

    public function __construct()
    {
        $this->salesModel = new SalesModel();
    }

    public function index()
    {
        $sales = $this->salesModel->paginate(20);
        
        return $this->respond([
            'success' => true,
            'data'    => $sales,
            'total'   => $this->salesModel->countAll()
        ]);
    }

    public function create()
    {
        $rules = [
            'customerId'    => 'required|is_natural',
            'items'         => 'required',
            'paymentMethod' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors(), 400);
        }

        $data = [
            'customerId'    => $this->request->getVar('customerId'),
            'totalAmount'   => $this->calculateTotal(),
            'paymentMethod' => $this->request->getVar('paymentMethod'),
            'status'        => 'completed'
        ];

        $this->salesModel->insert($data);

        return $this->respondCreated(['success' => true, 'message' => 'Sale created']);
    }

    private function calculateTotal()
    {
        // Calculate based on items sent in request
        $items = $this->request->getVar('items');
        $total = 0;
        
        foreach ($items as $item) {
            $total += $item['quantity'] * $item['unitPrice'];
        }
        
        return $total;
    }
}
\`\`\`

## Routes Configuration

\`\`\`php
<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;
use CodeIgniter\Router\RouteCollection;

class Routes extends BaseConfig
{
    public $routes;

    public function __construct()
    {
        $routes = service('routes');

        // Authentication routes (no JWT required)
        $routes->post('/api/auth/login', 'AuthController::login');

        // Protected routes (require JWT)
        $routes->group('/api', ['filter' => 'jwtauth'], function($routes) {
            // Sales routes
            $routes->get('sales', 'SalesController::index');
            $routes->post('sales', 'SalesController::create');
            $routes->get('sales/(:num)', 'SalesController::show/$1');
            $routes->delete('sales/(:num)', 'SalesController::delete/$1');

            // Customers routes
            $routes->get('customers', 'CustomersController::index');
            $routes->post('customers', 'CustomersController::create');
            $routes->put('customers/(:num)', 'CustomersController::update/$1');
            $routes->delete('customers/(:num)', 'CustomersController::delete/$1');

            // Inventory routes
            $routes->get('inventory', 'InventoryController::index');
            $routes->post('inventory', 'InventoryController::create');
            $routes->put('inventory/(:num)', 'InventoryController::update/$1');
            $routes->delete('inventory/(:num)', 'InventoryController::delete/$1');
            $routes->get('inventory/low-stock', 'InventoryController::lowStock');

            // Dashboard routes
            $routes->get('dashboard/stats', 'DashboardController::stats');
            $routes->get('dashboard/recent-sales', 'DashboardController::recentSales');
        });

        return $routes;
    }
}
\`\`\`

## CORS Configuration

In `.env`:
\`\`\`
CI_ENVIRONMENT = development
\`\`\`

In `app/Config/Cors.php`:
\`\`\`php
public $allowedOrigins = ['http://localhost:3000', 'https://yourdomain.com'];
public $allowedMethods = ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'];
public $allowedHeaders = ['Content-Type', 'Authorization'];
\`\`\`

## Deployment & Production

1. Set strong `JWT_SECRET` in `.env`
2. Enable HTTPS in production
3. Set up proper CORS headers
4. Run migrations: `php spark migrate`
5. Set proper file permissions
6. Use environment variables for sensitive data

---

This completes the backend structure. Implement each controller, model, and migration according to your specific business logic.
