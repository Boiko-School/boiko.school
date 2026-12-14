import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';
import StoriesClient from './StoriesClient';

export default async function Stories() {
  const t = await getTranslations('Stories');

  return (
    <Section spacing="custom" aria-label={t('ariaLabel')} className="bg-graphite px-(--page-padding) py-6">
      <StoriesClient
        labels={t.raw('items') as string[]}
        ariaLabel={t('ariaLabel')}
        closeLabel={t('closeStory')}
        previousLabel={t('previousStory')}
        nextLabel={t('nextStory')}
      />
    </Section>
  );
}
