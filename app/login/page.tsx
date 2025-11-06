import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">Inventory POS System</h1>
          <p className="text-muted-foreground">Professional inventory and sales management</p>
        </div>
        <LoginForm />
      </div>
    </main>
  )
}
