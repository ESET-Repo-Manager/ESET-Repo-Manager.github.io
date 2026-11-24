import { BigH2 } from "@/components/BigH2";
import { RoundedBlock } from "@/components/RoundedBlock";
import { RoundedH1 } from "@/components/RoundedH1";
import Image from "next/image";
import founding_crew from "@/public/founding_crew.png";
import { RoundedLink } from "@/components/RoundedLink";

function MyP(props: { children: React.ReactNode }) {
  return (
    <p className="text-muted text-justify sm:w-xl sm:tracking-widest">
      {props.children}
    </p>
  );
}

function MyDiv(props: { role: string; name: string }) {
  return (
    <div className="border-b-active-surface my-5 grid grid-flow-row grid-cols-2 gap-25 border-b-1 pb-2.5 sm:gap-50">
      <span>{props.role}</span>
      <span className="font-semibold text-white">{props.name}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-eset-main flex flex-col items-center p-5 text-white sm:p-10">
      <RoundedH1>ABOUT US</RoundedH1>
      <BigH2>From a study-hall sketch to the starting grid.</BigH2>
      <RoundedBlock>
        <figure className="w-sm rounded-2xl sm:w-full">
          <Image
            src={founding_crew}
            alt="image of the founding crew"
            className="rounded-2xl"
          ></Image>
          <figcaption className="text-muted py-3 text-xs sm:py-5 sm:text-sm">
            The founding crew
          </figcaption>
        </figure>
      </RoundedBlock>
      <div className="m-5 flex flex-col sm:flex-row">
        <section className="flex flex-col items-center gap-5 sm:flex-row-reverse sm:gap-25">
          <div className="bg-smooth-surface text-muted border-hovered-border flex flex-col items-center rounded-2xl border-1 border-solid p-5 text-center text-xs sm:text-base">
            <h3>THE FOUNDING CREW</h3>
            <ol className="mt-5">
              <MyDiv role="Founder" name="Thibaut Dochen"></MyDiv>
              <MyDiv role="Co-founder" name="Mathieu Noblesse"></MyDiv>
              <MyDiv role="Co-founder" name="Guillaume Warichet"></MyDiv>
              <MyDiv role="Co-founder" name="Julie Balfroid"></MyDiv>
              <MyDiv role="Co-founder" name="Oscar Vuylsteke"></MyDiv>
              <MyDiv role="Co-founder" name="Diandra Lahaeye"></MyDiv>
              <MyDiv role="Faculty advisor" name="Philippe Melotte"></MyDiv>
            </ol>
          </div>
          <div className="flex flex-col gap-5 sm:text-justify">
            <MyP>It all started with a realization.</MyP>
            <MyP>
              Early in the year, a few of us noticed something strange. all the
              school’s automotive clubs and projects had quietly disappeared.
              They no longer fit the administration’s vision of becoming a more
              sustainable, environmentally responsible school. At first, it felt
              like the end of something like there was no place left for
              students who loved building, designing, and working with machines.
            </MyP>
            <MyP>
              But then someone found it: a competition happening not far from
              us, where only electric solar cars were allowed to race. That
              changed everything.
            </MyP>
            <MyP>
              Instead of seeing sustainability as a limitation, we started
              seeing it as a direction. What if we built something that aligned
              with that vision instead of fighting it?
            </MyP>
            <MyP>
              The idea spread slowly at first. A few conversations after class,
              a couple of rough sketches and then we began talking to teachers,
              not with a finished plan, but with an ambition. They listened and
              they supported us. What began as a small group grew, step by step.
              Each new person brought something different: design ideas,
              technical skills, organization, motivation. We weren’t just trying
              to build a car anymore, we were building a project that made sense
              in today’s world. Now, we’re fully committed.
            </MyP>
            <MyP>
              Our goal isn’t just to participate in a competition. We want to
              become the first French-speaking school to lead a truly
              sustainable technical project, one that proves engineering,
              innovation, and environmental responsibility can go hand in hand.
            </MyP>
            <hr className="border-active-surface" />
            <p>
              We&apos;re not here to play. We&apos;re here to race.
              <span className="block font-semibold tracking-widest">
                — ESET crew
              </span>
            </p>
            <div className="flex flex-col gap-5 sm:flex-row">
              <RoundedLink
                src="/team"
                content="Meet the team"
                isDark={false}
                showArrow={true}
              ></RoundedLink>
              <RoundedLink
                src="/join"
                content="Join the crew"
                isDark={true}
                showArrow={false}
              ></RoundedLink>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
