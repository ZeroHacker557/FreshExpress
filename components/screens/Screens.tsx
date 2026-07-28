import type { Dict } from "@/content/i18n";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import {
  BasketScreen,
  ChatScreen,
  HomeScreen,
  ProfileScreen,
  TrackingScreen,
} from "@/components/ui/AppScreens";
import { SectionHeader } from "@/components/ui/Section";
import { ScreensRail } from "./ScreensRail";

/**
 * App screen showcase. The screens are drawn in code — replace with real
 * screenshots ({{SCREENSHOTS_PATH}}) by swapping the node in `screens` below.
 */
export function Screens({ d }: { d: Dict }) {
  const screens = [
    <HomeScreen key="home" d={d} />,
    <ChatScreen key="chat" d={d} />,
    <BasketScreen key="basket" d={d} />,
    <TrackingScreen key="tracking" d={d} />,
    <ProfileScreen key="profile" d={d} />,
  ];

  return (
    <section
      id="screens"
      className="scroll-mt-24 overflow-hidden bg-surface-raised py-section lg:py-section-lg"
    >
      <div className="container-page">
        <SectionHeader
          eyebrow={d.screens.eyebrow}
          title={d.screens.title}
          sub={d.screens.sub}
        />
      </div>

      <ScreensRail label={d.screens.title} hint={d.screens.hint}>
        {screens.map((screen, i) => (
          <figure
            key={d.screens.items[i].title}
            className="w-48 shrink-0 snap-center sm:w-52"
          >
            <PhoneFrame>{screen}</PhoneFrame>
            <figcaption className="mt-4 px-1">
              <p className="font-display text-[1rem] font-semibold tracking-tight">
                {d.screens.items[i].title}
              </p>
              <p className="mt-1 text-[0.8125rem] text-muted">
                {d.screens.items[i].text}
              </p>
            </figcaption>
          </figure>
        ))}
      </ScreensRail>
    </section>
  );
}
