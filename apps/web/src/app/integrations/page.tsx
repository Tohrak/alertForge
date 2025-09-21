"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  IconBrandInstagram, 
  IconBrandFacebook, 
  IconMail, 
  IconBrandTelegram, 
  IconBrandX,
  IconExternalLink,
  IconCopy,
  IconCheck
} from "@tabler/icons-react";

type IntegrationProvider = 'instagram' | 'messenger' | 'gmail' | 'telegram' | 'x';

interface Integration {
  id: IntegrationProvider;
  name: string;
  description: string;
  icon: React.ReactNode;
  status: 'connected' | 'disconnected';
  needsOAuth: boolean;
}

const integrations: Integration[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Connectez votre compte Instagram pour gérer vos DM',
    icon: <IconBrandInstagram className="h-6 w-6" />,
    status: 'disconnected',
    needsOAuth: true
  },
  {
    id: 'messenger',
    name: 'Messenger',
    description: 'Connectez votre page Facebook pour Messenger',
    icon: <IconBrandFacebook className="h-6 w-6" />,
    status: 'disconnected',
    needsOAuth: true
  },
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Connectez votre compte Gmail',
    icon: <IconMail className="h-6 w-6" />,
    status: 'disconnected',
    needsOAuth: true
  },
  {
    id: 'telegram',
    name: 'Telegram',
    description: 'Créez un bot Telegram pour recevoir les messages',
    icon: <IconBrandTelegram className="h-6 w-6" />,
    status: 'disconnected',
    needsOAuth: false
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    description: 'Connectez votre compte X pour gérer vos DM',
    icon: <IconBrandX className="h-6 w-6" />,
    status: 'disconnected',
    needsOAuth: true
  }
];

export default function IntegrationsPage() {
  const [loading, setLoading] = useState<IntegrationProvider | null>(null);
  const [telegramKey, setTelegramKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleConnect = async (provider: IntegrationProvider) => {
    setLoading(provider);
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/integrations/${provider}/connect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Ajoutez ici l'auth header si nécessaire
        },
        // Ajoutez le workspaceId dans le body si nécessaire
        body: JSON.stringify({})
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erreur lors de la connexion');
      }

      if (provider === 'telegram') {
        // Pour Telegram, on affiche la clé/token
        setTelegramKey(data.botToken || data.webhookUrl || data.key);
        toast.success('Bot Telegram créé ! Copiez la clé ci-dessous.');
      } else {
        // Pour OAuth, on redirige vers l'URL
        if (data.authUrl || data.redirectUrl) {
          window.location.href = data.authUrl || data.redirectUrl;
        } else {
          toast.success(`${provider} connecté avec succès !`);
        }
      }
    } catch (error) {
      console.error('Erreur connexion:', error);
      toast.error(error instanceof Error ? error.message : 'Erreur lors de la connexion');
    } finally {
      setLoading(null);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Clé copiée dans le presse-papiers !');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Erreur lors de la copie');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Intégrations</h1>
        <p className="text-muted-foreground mt-2">
          Connectez vos comptes pour centraliser tous vos messages dans NotifBoost.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card key={integration.id} className="relative">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-muted rounded-lg">
                  {integration.icon}
                </div>
                <div>
                  <CardTitle className="text-lg">{integration.name}</CardTitle>
                  <Badge 
                    variant={integration.status === 'connected' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {integration.status === 'connected' ? 'Connecté' : 'Non connecté'}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                {integration.description}
              </CardDescription>
              
              <Button
                onClick={() => handleConnect(integration.id)}
                disabled={loading === integration.id || integration.status === 'connected'}
                className="w-full"
                variant={integration.status === 'connected' ? 'outline' : 'default'}
              >
                {loading === integration.id ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                    Connexion...
                  </>
                ) : integration.status === 'connected' ? (
                  <>
                    <IconCheck className="h-4 w-4 mr-2" />
                    Connecté
                  </>
                ) : (
                  <>
                    <IconExternalLink className="h-4 w-4 mr-2" />
                    Connecter {integration.name}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal/Section pour afficher la clé Telegram */}
      {telegramKey && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <IconBrandTelegram className="h-5 w-5 mr-2" />
              Bot Telegram créé
            </CardTitle>
            <CardDescription>
              Votre bot Telegram a été créé avec succès. Copiez la clé ci-dessous et suivez les instructions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Clé du bot :</label>
                <div className="flex items-center space-x-2 mt-1">
                  <code className="flex-1 p-3 bg-muted rounded-md text-sm font-mono">
                    {telegramKey}
                  </code>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(telegramKey)}
                  >
                    {copied ? (
                      <IconCheck className="h-4 w-4" />
                    ) : (
                      <IconCopy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-2">
                <p><strong>Instructions :</strong></p>
                <ol className="list-decimal list-inside space-y-1 ml-4">
                  <li>Ouvrez Telegram et cherchez @BotFather</li>
                  <li>Envoyez /newbot et suivez les instructions</li>
                  <li>Utilisez la clé ci-dessus pour configurer votre bot</li>
                  <li>Votre bot sera automatiquement connecté à NotifBoost</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}