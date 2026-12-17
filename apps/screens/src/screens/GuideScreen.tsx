import { useTranslation } from 'react-i18next';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Typography } from 'antd';
import { TiaCard, TiaTabs } from '@tiaui/ui';
import type { SampleScreen } from '../types';

const TOPICS = ['customize', 'language', 'export', 'upgrade'] as const;

function GuideScreen() {
  const { t } = useTranslation();
  return (
    <TiaCard tiaId="guide.card" title={t('guide.title.main')}>
      <TiaTabs
        tiaId="guide.tabs"
        items={TOPICS.map((topic) => ({
          key: topic,
          label: t(`guide.tab.${topic}`),
          children: <Typography.Paragraph>{t(`guide.text.${topic}`)}</Typography.Paragraph>,
        }))}
      />
    </TiaCard>
  );
}

export const guideScreen: SampleScreen = {
  id: 'guide',
  titleKey: 'nav.menu.guide',
  icon: <QuestionCircleOutlined />,
  Component: GuideScreen,
  instances: [
    { tiaId: 'guide.card', component: 'Card', textKeys: { title: 'guide.title.main' } },
    {
      tiaId: 'guide.tabs',
      component: 'Tabs',
      textKeys: Object.fromEntries(
        TOPICS.flatMap((topic) => [
          [`items.${topic}`, `guide.tab.${topic}`],
          [`children.${topic}`, `guide.text.${topic}`],
        ]),
      ),
    },
  ],
};
