
import React, { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type IconProps = {
  size?: number;
  color?: string;
};

const createIcon = (glyph: string) => ({
  size = 24,
  color = '#000000',
}: IconProps) => (
  <Text style={{ fontSize: size, color, lineHeight: size }}>{glyph}</Text>
);

const Bell = createIcon('♧');
{/* <Image
  source={require('../assets/icons/notify.png')}
  style={styles.notifyIcon}
  resizeMode="contain"
/> */}
const Camera = createIcon('');
const Check = createIcon('');
const ChevronLeft = createIcon('‹');
const ChevronRight = createIcon('›');
const Home = createIcon('⌂');
const MapPin = createIcon('L');
const Route = createIcon('↗');
const User = createIcon('♙');

const COLORS = {
  background: '#F2F5F9',
  white: '#FFFFFF',
  navy: '#14263D',
  blue: '#07558D',
  lightBlue: '#EAF2F8',
  text: '#17263A',
  gray: '#78889D',
  border: '#D8E0E9',
  green: '#16845B',
};

type TabItemProps = {
  label: string;
  icon: React.ElementType;
  active: boolean;
  onPress: () => void;
};

const BottomTab = ({
  label,
  icon: Icon,
  active,
  onPress,
}: TabItemProps) => (
  <TouchableOpacity
    style={styles.tabItem}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={[styles.tabIcon, active && styles.activeTabIcon]}>
      <Icon
        size={19}
        color={active ? COLORS.navy : COLORS.gray}
        strokeWidth={1.8}
      />
    </View>

    <Text style={[styles.tabText, active && styles.activeTabText]}>
      {label}
    </Text>
  </TouchableOpacity>
);

export default function BDOabvScreen() {
  const [notes, setNotes] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(720);
  const [activeTab, setActiveTab] = useState('Visits');

  // Visit timer
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return [
      String(hours).padStart(2, '0'),
      String(minutes).padStart(2, '0'),
      String(secs).padStart(2, '0'),
    ].join(':');
  };

  const handlePhoto = () => {
    Alert.alert('Visit Photo', 'Camera integration will be added here.');
  };

  const handleCheckout = () => {
    Alert.alert(
      'Confirm Checkout',
      'Are you sure you want to complete this visit?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Check Out',
          onPress: () => {
            Alert.alert('Success', 'Visit submitted successfully!');
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>

        {/* Top Header */}
        <View style={styles.topHeader}>
          <Text style={styles.brandText}>
            BDO · Active business visit
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* Navigation Header */}
          <View style={styles.navHeader}>
            <TouchableOpacity>
              <ChevronLeft size={21} color={COLORS.navy} />
            </TouchableOpacity>

            <Text style={styles.navTitle}>FIELD WORK</Text>

            <TouchableOpacity>
              <Bell size={18} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          {/* Page Heading */}
          <Text style={styles.pageTitle}>Record a visit</Text>

          <Text style={styles.subtitle}>
            Visit 07 · Track time at your business location
          </Text>

          {/* Business Name */}
          <Text style={styles.fieldLabel}>
            Business / customer name
          </Text>

          <View style={styles.businessInput}>
            <Text style={styles.businessText}>
              Business visit 07
            </Text>
          </View>

          {/* Visit Card */}
          <View style={styles.visitCard}>

            <View style={styles.cardHeader}>
              <Text style={styles.blueLabel}>
                VISIT 07 · TARGET 7 OF 10
              </Text>

              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>
                  Visit active
                </Text>
              </View>
            </View>

            <View style={styles.checkinRow}>
              <View>
                <Text style={styles.smallLabel}>
                  1 · Check in
                </Text>

                <Text style={styles.checkinTime}>
                  02:00 PM
                </Text>
              </View>

              <View>
                <Text style={styles.smallLabel}>
                  2 · Check out
                </Text>

                <Text style={styles.notYet}>
                  Not yet
                </Text>
              </View>
            </View>

            <View style={styles.separator} />

            <Text style={styles.blueLabel}>
              TIME SPENT AT BUSINESS
            </Text>

            <View style={styles.timerRow}>
              <Text style={styles.timer}>
                {formatTime(elapsedSeconds)}
              </Text>

              <Text style={styles.timerStatus}>
                Timer running
              </Text>
            </View>

            <Text style={styles.gpsCaption}>
              Checked in at this place · GPS accuracy ±8 m
            </Text>
          </View>

          {/* Visit Photo */}
          <Text style={styles.sectionLabel}>
            Visit photo
          </Text>

          <TouchableOpacity
            style={styles.photoCard}
            onPress={handlePhoto}
            activeOpacity={0.8}
          >
            
            <Camera
            size={25}
            color={COLORS.blue}
            />
            

            <Text style={styles.photoTitle}>
              Take a photo at this location
            </Text>

            <Text style={styles.photoSubtitle}>
              Use your camera to capture visit evidence.
            </Text>
          </TouchableOpacity>

          {/* Current Location */}
          <View style={styles.locationCard}>
            <MapPin size={19} color={COLORS.blue} />

            <View style={styles.locationContent}>
              <Text style={styles.locationTitle}>
                Current location captured
              </Text>

              <Text style={styles.locationSubtitle}>
                GPS accuracy: ±8 m · Updated just now
              </Text>
            </View>

            <Check size={16} color={COLORS.green} />
          </View>

          {/* Visit Notes */}
          <Text style={styles.sectionLabel}>
            Visit notes
          </Text>

          <TextInput
            style={styles.notesInput}
            placeholder="What did you discuss? Add a short summary."
            placeholderTextColor={COLORS.gray}
            multiline
            textAlignVertical="top"
            value={notes}
            onChangeText={setNotes}
          />

          {/* Checkout Button */}
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleCheckout}
            activeOpacity={0.85}
          >
            <Text style={styles.checkoutText}>
              Check out & submit visit
            </Text>

            <ChevronRight size={20} color="#00B9E8" />
          </TouchableOpacity>

          <Text style={styles.footerHint}>
            Check-out saves your location and total visit time.
          </Text>

        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNavigation}>

          <BottomTab
            label="Home"
            icon={Home}
            active={activeTab === 'Home'}
            onPress={() => setActiveTab('Home')}
          />

          <BottomTab
            label="Visits"
            icon={MapPin}
            active={activeTab === 'Visits'}
            onPress={() => setActiveTab('Visits')}
          />

          <BottomTab
            label="Travel"
            icon={Route}
            active={activeTab === 'Travel'}
            onPress={() => setActiveTab('Travel')}
          />

          <BottomTab
            label="Profile"
            icon={User}
            active={activeTab === 'Profile'}
            onPress={() => setActiveTab('Profile')}
          />

        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  topHeader: {
    marginTop: 40,
    height: 39,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  brandText: {
    marginTop: 10,
    fontSize: 22,
    color: '#020814',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },

  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 37,
    gap: 12,
  },

  navTitle: {
    color: COLORS.blue,
    fontSize: 9,
    fontWeight: '700',
    flex: 1,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 3,
  },

  subtitle: {
    fontSize: 10,
    color: COLORS.gray,
    marginTop: 5,
    marginBottom: 17,
  },

  fieldLabel: {
    fontSize: 9,
    color: '#63758B',
    marginBottom: 5,
  },

  businessInput: {
    height: 34,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 11,
    marginBottom: 13,
    elevation: 2,
  },

  businessText: {
    color: '#65768D',
    fontSize: 13,
  },

  visitCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 12,
    marginBottom: 16,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  blueLabel: {
    color: COLORS.blue,
    fontSize: 8,
    fontWeight: '700',
  },

  statusBadge: {
    backgroundColor: COLORS.lightBlue,
    borderRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 13,
  },

  statusText: {
    color: COLORS.blue,
    fontSize: 8,
    fontWeight: '600',
  },

  checkinRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 30,
  },

  smallLabel: {
    color: '#65758C',
    fontSize: 8,
    marginBottom: 5,
  },

  checkinTime: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },

  notYet: {
    fontSize: 12,
    color: '#65758C',
    fontWeight: '600',
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 9,
  },

  timerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },

  timer: {
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.text,
  },

  timerStatus: {
    fontSize: 9,
    color: COLORS.blue,
  },

  gpsCaption: {
    fontSize: 8,
    color: COLORS.gray,
    marginTop: 5,
  },

  sectionLabel: {
    fontSize: 9,
    color: '#65758C',
    marginBottom: 6,
  },

  photoCard: {
    height: 107,
    backgroundColor: '#EAF1F7',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 11,
  },

  photoTitle: {
    fontSize: 10,
    color: COLORS.text,
    fontWeight: '700',
    marginTop: 11,
  },

  photoSubtitle: {
    fontSize: 8,
    color: COLORS.gray,
    marginTop: 7,
  },

  locationCard: {
    minHeight: 50,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    marginBottom: 14,
    elevation: 2,
  },

  locationContent: {
    flex: 1,
    marginLeft: 9,
  },

  locationTitle: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.text,
  },

  locationSubtitle: {
    fontSize: 8,
    color: COLORS.gray,
    marginTop: 5,
  },

  notesInput: {
    height: 55,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
    fontSize: 9,
    color: COLORS.text,
    marginBottom: 13,
  },

  checkoutButton: {
    height: 34,
    backgroundColor: COLORS.navy,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  checkoutText: {
    fontSize: 9,
    color: COLORS.white,
    fontWeight: '600',
  },

  footerHint: {
    fontSize: 8,
    color: COLORS.gray,
    marginTop: 9,
    marginBottom: 5,
  },

  bottomNavigation: {
    height: 55,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E7EBF0',
  },

  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '23%',
  },

  tabIcon: {
    width: 46,
    height: 33,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },

  activeTabIcon: {
    backgroundColor: COLORS.lightBlue,
  },

  tabText: {
    fontSize: 8,
    color: COLORS.gray,
    marginTop: 1,
  },

  activeTabText: {
    color: COLORS.navy,
    fontWeight: '600',
  },
});
