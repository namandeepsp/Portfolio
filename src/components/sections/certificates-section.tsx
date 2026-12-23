import { SectionWrapper } from '@/components/common/section-wrapper';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { certificates } from '@/lib/data';
import type { Certificate } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { Award, ExternalLink, CalendarDays, Maximize2 } from 'lucide-react';
import contentConfig from '@/config/content.json';

function CertificateItem({ certificate }: { certificate: Certificate }) {
  const certificatesContent = contentConfig.certificatesSection;
  return (
    <Card className="flex h-full flex-col overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl">
      {certificate.imageUrl && (
        <Dialog>
          <div className="group relative aspect-[3/2] w-full overflow-hidden bg-muted">
            <Image
              src={certificate.imageUrl}
              alt={certificate.name}
              fill
              style={{ objectFit: 'contain' }}
              className="p-2 transition-transform duration-500 group-hover:scale-[1.03]"
              data-ai-hint="certificate document"
            />

            <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
              <DialogTrigger asChild>
                <Button
                  type="button"
                  size="sm"
                  className="bg-transparent hover:bg-transparent translate-y-2 border-0 text-white text-8xl shadow-lg transition-transform duration-300 hover:text-white group-hover:translate-y-0 group-focus-within:translate-y-0"
                >
                  <Maximize2 className="h-4 w-4 text-white" />
                </Button>
              </DialogTrigger>
            </div>
          </div>

          <DialogContent
            className="h-screen w-screen max-w-none overflow-hidden rounded-none border-0 bg-[#09090b] p-0 [&>button]:z-50 [&>button]:rounded-full [&>button]:bg-transparent [&>button]:p-2 [&>button]:text-white [&>button]:opacity-100 [&>button]:ring-0 [&>button]:transition-colors [&>button]:hover:bg-transparent [&>button]:hover:text-white [&>button>svg]:h-6 [&>button>svg]:w-6 [&>button>svg]:text-white"
          >
            <DialogTitle className="sr-only">{certificate.name}</DialogTitle>
            <DialogDescription className="sr-only">
              Expanded preview of the {certificate.name} certificate.
            </DialogDescription>
            <div className="relative h-full w-full">
              <Image
                src={certificate.imageUrl}
                alt={`${certificate.name} — expanded preview`}
                fill
                priority
                sizes="100vw"
                style={{ objectFit: 'contain' }}
                className="p-4"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
      <CardHeader className="p-4 md:p-6">
        <CardTitle className="font-headline text-lg text-primary">{certificate.name}</CardTitle>
        <CardDescription className="text-sm text-foreground/80">{certificate.issuingOrganization}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-4 md:p-6 pt-0">
        <div className="flex items-center text-xs text-muted-foreground">
          <CalendarDays className="mr-1.5 h-3.5 w-3.5" />
          {certificatesContent.issuedLabel} {certificate.date}
        </div>
      </CardContent>
      {certificate.credentialUrl && (
        <CardFooter className="p-4 md:p-6 pt-0">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> {certificatesContent.viewCredentialButton}
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export function CertificatesSection() {
  if (certificates.length === 0) return null;
  const certificatesContent = contentConfig.certificatesSection;

  return (
    <SectionWrapper id="certificates" title={certificatesContent.title} subtitle={certificatesContent.subtitle} icon={Award}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map(cert => (
          <CertificateItem key={cert.id} certificate={cert} />
        ))}
      </div>
    </SectionWrapper>
  );
}
