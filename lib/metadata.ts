import type { Metadata } from 'next';
import config from '@/src/config.json';
import { absoluteUrl, metadataBase } from './urls';

const siteName = config.school.name;
const defaultDescription = config.school.description;
const defaultOgImage = absoluteUrl('/assets/bg-hero.jpeg');

export const baseMetadata: Metadata = {
  metadataBase,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  openGraph: {
    type: 'website',
    siteName,
    url: '/',
    title: siteName,
    description: defaultDescription,
    images: [{ url: defaultOgImage }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: defaultDescription,
    images: [defaultOgImage],
  },
  alternates: {
    canonical: '/',
  },
};

type PageMetaOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  robots?: Metadata['robots'];
};

export const buildPageMetadata = ({ title, description, path, image, robots }: PageMetaOptions): Metadata => {
  const canonical = path.startsWith('/') ? path : `/${path}`;
  const ogImage = absoluteUrl(image || '/assets/bg-hero.jpeg');

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName,
      url: canonical,
      title,
      description,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots,
  };
};
