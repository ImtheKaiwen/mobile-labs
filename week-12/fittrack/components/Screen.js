import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from './ui/text';
import { Button } from './ui/button';

export function Screen({ children, className = '', contentClassName = '', keyboard = false }) {
  const content = (
    <SafeAreaView className={`flex-1 bg-background ${className}`}>
      <ScrollView
        className="flex-1"
        contentContainerClassName={`w-full max-w-xl self-center gap-5 px-5 pb-10 pt-5 ${contentClassName}`}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );

  if (!keyboard) return content;
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {content}
    </KeyboardAvoidingView>
  );
}

export function PageHeader({ title, subtitle, right }) {
  return (
    <View className="flex-row items-start justify-between gap-4 pb-1">
      <View className="flex-1 gap-1">
        <Text
          variant="h1"
          className="text-left text-4xl font-normal leading-tight text-primary"
          style={{ fontFamily: 'MarckScript_400Regular' }}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-base leading-6 text-muted-foreground" style={{ fontFamily: 'Andika_400Regular' }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right}
    </View>
  );
}

export function SectionHeading({ title, action }) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <Text variant="h3" className="text-xl text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
        {title}
      </Text>
      {action}
    </View>
  );
}

export function BodyText({ children, className = '', style, ...props }) {
  return (
    <Text
      className={`text-base leading-6 text-foreground ${className}`}
      style={[{ fontFamily: 'Andika_400Regular' }, style]}
      {...props}
    >
      {children}
    </Text>
  );
}

export function ActionButton({ children, variant = 'default', size = 'lg', className = '', ...props }) {
  return (
    <Button
      variant={variant}
      size={size}
      className={`min-h-12 rounded-xl ${className}`}
      {...props}
    >
      <Text className="text-base font-semibold" style={{ fontFamily: 'Andika_700Bold' }}>
        {children}
      </Text>
    </Button>
  );
}

export function FeedbackBanner({ children, tone = 'error' }) {
  const tones = {
    error: 'border-destructive/35 bg-destructive/10 text-destructive',
    success: 'border-primary/25 bg-secondary text-secondary-foreground',
    info: 'border-border bg-muted text-foreground',
  };
  return (
    <View
      accessibilityRole={tone === 'error' ? 'alert' : 'text'}
      className={`rounded-xl border px-4 py-3 ${tones[tone] || tones.info}`}
    >
      <BodyText className="text-sm">{children}</BodyText>
    </View>
  );
}

export function LoadingState({ label = 'Yükleniyor...' }) {
  return (
    <SafeAreaView className="flex-1 items-center justify-center gap-3 bg-background px-6">
      <View className="h-2 w-32 overflow-hidden rounded-full bg-muted">
        <View className="h-full w-1/2 rounded-full bg-primary" />
      </View>
      <BodyText accessibilityLiveRegion="polite" className="text-muted-foreground">
        {label}
      </BodyText>
    </SafeAreaView>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <View className="items-start gap-2 rounded-2xl border border-dashed border-border bg-muted/40 p-5">
      <BodyText style={{ fontFamily: 'Andika_700Bold' }}>{title}</BodyText>
      <BodyText className="text-sm text-muted-foreground">{description}</BodyText>
      {action}
    </View>
  );
}
