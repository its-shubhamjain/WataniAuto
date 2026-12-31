import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import mark from '@/assets/images/splash-icon.png';
import { useMyBookings } from '@/features/bookings/booking-queries';
import { BookingCard } from '@/features/bookings/booking-card';
import { BrandGrid } from '@/features/catalogue/brand-grid';
import { useBrands, useModels } from '@/features/catalogue/catalogue-queries';
import { FeaturedCar } from '@/features/catalogue/featured-car';
import { usePosts } from '@/features/news/news';
import { PostCard } from '@/features/news/post-card';
import { useSession } from '@/features/session/session-provider';
import { AppScreen } from '@/features/shell/app-screen';
import { spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Grid } from '@/shared/ui/atoms/grid';
import { SectionHeader } from '@/shared/ui/molecules/section-header';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { WebsiteHome } from './website-home';

const BRANDS_ON_HOME = 8;
const POSTS_ON_HOME = 3;

export function HomeScreen() {
  return useBreakpoint() === 'mobile' ? <PhoneHome /> : <WebsiteHome />;
}

function PhoneHome() {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useSession();
  const brands = useBrands();
  const models = useModels();
  const posts = usePosts();
  const [latestBooking] = useMyBookings().data ?? [];

  return (
    <AppScreen>
      <View style={styles.greeting}>
        <Image source={mark} contentFit="contain" style={styles.mark} />
        <View style={styles.hello}>
          <AppText tone="muted">{t('home.hello')}</AppText>
          <AppText variant="title" accessibilityRole="header">
            {session.status === 'signedIn' ? (session.user.name ?? session.user.email) : t('home.guest')}
          </AppText>
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title={t('home.brands')} action={{ label: t('home.viewAll'), onPress: () => router.push('/explore') }} />
        <QueryView query={brands}>{(all) => <BrandGrid brands={all.slice(0, BRANDS_ON_HOME)} />}</QueryView>
      </View>

      <View style={styles.section}>
        <SectionHeader title={t('home.featured')} action={{ label: t('home.viewAll'), onPress: () => router.push('/models') }} />
        <QueryView query={models}>
          {(all) => {
            const featured = all.find((model) => model.featured);
            return featured ? <FeaturedCar model={featured} /> : null;
          }}
        </QueryView>
      </View>

      {latestBooking ? (
        <View style={styles.section}>
          <SectionHeader
            title={t('home.latestBooking')}
            action={{ label: t('home.viewAll'), onPress: () => router.push('/bookings') }}
          />
          <BookingCard booking={latestBooking} />
        </View>
      ) : null}

      <View style={styles.section}>
        <SectionHeader title={t('home.news')} />
        <QueryView query={posts}>
          {(all) => (
            <Grid>
              {all.slice(0, POSTS_ON_HOME).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </Grid>
          )}
        </QueryView>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  greeting: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mark: { width: 40, height: 40 },
  hello: { flex: 1 },
  section: { gap: spacing.sm },
});
