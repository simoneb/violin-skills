import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { A4_MAX, A4_MIN } from '@/music/notes';
import { A4_PRESETS, useSettings } from '@/state/settings';
import { ChipRow } from './chip-row';
import { PressableScale } from './pressable-scale';
import { ThemedText } from './themed-text';

const PRESET_OPTIONS = A4_PRESETS.map((hz) => ({ value: hz as number, label: `${hz}` }));

interface A4PickerProps {
  /** Show the preset chips under the stepper (Home); the tuner keeps just the stepper. */
  showPresets?: boolean;
}

/**
 * Reference-pitch control: a ±1 Hz stepper for any value in range (e.g. an
 * orchestra's 441) plus optional quick-pick presets. Writes the shared A4
 * setting, so drone, tuner, scales and intonation trainer all follow it.
 */
export function A4Picker({ showPresets = false }: A4PickerProps) {
  const theme = useTheme();
  const a4 = useSettings((s) => s.a4);
  const setA4 = useSettings((s) => s.setA4);

  const stepButton = (delta: -1 | 1) => {
    const disabled = delta < 0 ? a4 <= A4_MIN : a4 >= A4_MAX;
    return (
      <PressableScale
        onPress={() => setA4(a4 + delta)}
        disabled={disabled}
        pressedScale={0.9}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={delta < 0 ? 'Lower A4 by 1 Hz' : 'Raise A4 by 1 Hz'}
        style={{
          ...styles.stepButton,
          backgroundColor: theme.backgroundElement,
          borderColor: theme.border,
          opacity: disabled ? 0.4 : 1,
        }}>
        <MaterialCommunityIcons
          name={delta < 0 ? 'minus' : 'plus'}
          size={20}
          color={theme.text}
        />
      </PressableScale>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.stepperRow}>
        <ThemedText type="smallBold" themeColor="textSecondary">
          A4
        </ThemedText>
        {stepButton(-1)}
        <ThemedText type="smallBold" style={styles.value} accessibilityLiveRegion="polite">
          {a4} Hz
        </ThemedText>
        {stepButton(1)}
      </View>
      {showPresets && <ChipRow options={PRESET_OPTIONS} selected={a4} onSelect={setA4} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    minWidth: 64,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
});
