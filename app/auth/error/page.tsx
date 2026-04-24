import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Leaf, AlertTriangle } from 'lucide-react'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-background">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
          <Leaf className="w-7 h-7 text-primary-foreground" />
        </div>
        <span className="text-2xl font-bold text-foreground">Eko-Bukavu</span>
      </Link>

      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <CardTitle className="text-2xl">Erreur d&apos;authentification</CardTitle>
          <CardDescription>
            Une erreur s&apos;est produite lors de l&apos;authentification
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Le lien a peut-etre expire ou est invalide. 
            Veuillez reessayer de vous connecter ou creer un nouveau compte.
          </p>

          <div className="flex flex-col gap-2 pt-4">
            <Link href="/auth/login">
              <Button className="w-full">
                Se connecter
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button variant="outline" className="w-full">
                Creer un compte
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
