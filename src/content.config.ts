import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  url: z.url(),
});

/**
 * Une « protection » = une action concrète que le microentrepreneur réalise chez lui.
 * Les métadonnées vivent dans le frontmatter, les étapes dans le corps Markdown.
 * Tant que `draft: true`, seuls `order`, `title` et `short` sont obligatoires :
 * la protection apparaît « Bientôt » sur l'accueil et n'a pas de page.
 */
const protections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/protections' }),
  schema: z
    .object({
      order: z.number().int().positive(),
      draft: z.boolean().default(false),
      /** Titre formulé comme une action, affiché en haut de la page. */
      title: z.string(),
      /** Nom court pour la liste d'accueil. */
      short: z.string(),
      duration: z.string().optional(),
      difficulty: z.enum(['facile', 'moyen']).optional(),
      /** 2-3 phrases, avec un scénario concret. */
      why: z.string().optional(),
      /** Ce qu'il faut avoir sous la main. */
      needs: z.array(z.string()).optional(),
      /** Critère simple et observable pour savoir que c'est fait. */
      verify: z.string().optional(),
      /** Aide officielle de la plateforme, en secours si l'interface a changé. */
      officialHelp: z.array(link).optional(),
      /** Recommandation officielle sur laquelle s'appuie la protection. */
      source: link.optional(),
      /** Date de dernière vérification des étapes. */
      verifiedAt: z.coerce.date().optional(),
    })
    .superRefine((p, ctx) => {
      if (p.draft) return;
      const required = ['duration', 'difficulty', 'why', 'needs', 'verify', 'officialHelp', 'source', 'verifiedAt'] as const;
      for (const key of required) {
        if (p[key] === undefined) {
          ctx.addIssue({
            code: 'custom',
            path: [key],
            message: `« ${key} » est obligatoire pour une protection publiée (draft: false).`,
          });
        }
      }
    }),
});

export const collections = { protections };
