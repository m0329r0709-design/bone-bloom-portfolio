import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Code2,
  Users,
  Wifi,
  Sparkles,
  Volume2,
  Trophy,
  Gamepad2,
} from "lucide-react";

const playUrl = "https://skull-online.vercel.app/";
const githubUrl = "https://github.com/Minizu424/skull-online";

const images = {
  logo: "/works/bone-bloom/title_logo.webp",
  lobby: "/works/bone-bloom/lobby.png",
  playingReveal: "/works/bone-bloom/playing-reveal.png",
  playingTable: "/works/bone-bloom/playing-table.png",
  result: "/works/bone-bloom/result.png",
};

const techs = [
  "React",
  "TypeScript",
  "Socket.io",
  "Express",
  "Vite",
  "GitHub",
  "Vercel",
];

const highlights = [
  {
    icon: Wifi,
    title: "リアルタイムオンライン対戦",
    text: "Socket.ioを使って、入室・Ready・ゲーム進行・カード公開を複数端末で同期。",
  },
  {
    icon: Sparkles,
    title: "世界観に合わせたUI演出",
    text: "スカル、薔薇、金装飾を軸に、ロビー・プレイ・リザルトまで一貫した画面を制作。",
  },
  {
    icon: Gamepad2,
    title: "ブラフゲームとしての操作設計",
    text: "カードを伏せる、宣言する、めくる、勝利数を見る流れを画面上で分かりやすく整理。",
  },
  {
    icon: Volume2,
    title: "全画面で音量UIを統一",
    text: "タイトル、ロビー、プレイ、リザルトで音量・ミュート状態を共有し、操作感を統一。",
  },
];

const roles = [
  "ロビーページのUI調整とプレイヤー参加アニメーション",
  "プレイヤーフレーム内のスカルアイコン・ホストクラウン表示",
  "カードめくり演出の調整と左右反転バグの修正",
  "タイトル・ロビー・プレイ・リザルトの音量UI統一",
  "Git/GitHubを使ったブランチ運用とPRベースの共同開発",
];

const rules = [
  {
    step: "01",
    title: "カードを出す",
    text: "自分のターンに、手札からカードを1枚選び、裏向きで場に出します。",
  },
  {
    step: "02",
    title: "カードの種類",
    text: "カードにはスカル・ローズ・ダブルローズがあります。ローズは花1枚分、ダブルローズは花2枚分として数えます。",
  },
  {
    step: "03",
    title: "チャレンジを宣言",
    text: "場のカードが増えたら、めくる花の枚数を宣言できます。宣言する枚数は、前のプレイヤーの宣言枚数より多くする必要があります。",
  },
  {
    step: "04",
    title: "パスする",
    text: "これ以上宣言できない、または危険だと感じた場合はパスを選択します。",
  },
  {
    step: "05",
    title: "カードをめくる",
    text: "チャレンジでは、まず自分の出したカードをめくり、その後ほかのプレイヤーの場のカードを上からめくります。",
  },
  {
    step: "06",
    title: "成功と失敗",
    text: "スカルをめくらずに、宣言した花の枚数を達成できれば成功です。スカルをめくると失敗になり、手札を1枚失います。",
  },
  {
    step: "07",
    title: "勝利条件",
    text: "相手のカードを読みながら、チャレンジを2回成功させたプレイヤーが勝利です。",
  },
];

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
};

function SectionTitle({
  eyebrow,
  title,
  children,
}: SectionTitleProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold tracking-[0.35em] text-rose-300/90">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      {children && (
        <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">
          {children}
        </p>
      )}
    </div>
  );
}

type ImageCardProps = {
  src: string;
  title: string;
  description: string;
  className?: string;
};

function ImageCard({
  src,
  title,
  description,
  className = "",
}: ImageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      className={`group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/40 ${className}`}
    >
      <div className="overflow-hidden bg-black/40">
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-black text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-zinc-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function BoneBloomWorkPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080407] text-white">
      <section className="relative min-h-screen px-5 py-10 md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,0,120,0.28),transparent_34%),radial-gradient(circle_at_18%_78%,rgba(255,180,50,0.18),transparent_30%),radial-gradient(circle_at_82%_72%,rgba(120,0,255,0.18),transparent_30%),linear-gradient(180deg,#17070e_0%,#080407_58%,#030203_100%)]" />

        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.20)_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(45deg,rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(-45deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:42px_42px]" />

        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full border border-rose-400/20 bg-rose-700/10 blur-sm" />
        <div className="absolute -right-32 bottom-24 h-96 w-96 rounded-full border border-amber-300/20 bg-amber-500/10 blur-sm" />

        <div className="absolute left-10 top-10 hidden h-40 w-40 rotate-12 rounded-full border border-amber-300/20 md:block" />
        <div className="absolute bottom-16 right-16 hidden h-28 w-28 -rotate-12 rounded-full border border-rose-300/20 md:block" />

        <div className="absolute left-0 right-0 top-0 h-40 bg-gradient-to-b from-rose-900/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent" />

        <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-center text-center">
          <motion.img
            src={images.logo}
            alt="BONE BLOOM"
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 w-full max-w-3xl drop-shadow-[0_0_34px_rgba(0,210,255,0.45)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-xl font-black tracking-[0.2em] text-amber-200 md:text-3xl">
              花を信じるか、骨を疑うか。
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-200 md:text-lg">
              BONE BLOOMは、4人で遊べるオンライン対戦型ブラフゲームです。
              プレイヤーはローズ・スカル・ダブルローズを出し合い、
              相手の伏せカードを読みながら勝利を狙います。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={playUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-500 px-7 py-4 text-base font-black text-black shadow-lg shadow-orange-900/40 transition hover:-translate-y-1 hover:brightness-110"
            >
              Play BONE BLOOM <ExternalLink size={18} />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-base font-black text-white shadow-lg shadow-black/30 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
            >
              GitHub <Code2 size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="relative px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="SCREENSHOTS" title="ゲーム画面">
            ロビー参加、カードの配置、めくり演出、勝利画面まで、
            オンライン対戦ゲームとして一連の体験を実装しました。
          </SectionTitle>

          <div className="grid gap-6 lg:grid-cols-2">
            <ImageCard
              src={images.lobby}
              title="Lobby"
              description="プレイヤーカラーごとのフレーム、スカルアイコン、Ready状態、ホスト表示を含むロビー画面。"
            />

            <ImageCard
              src={images.playingReveal}
              title="Card Reveal"
              description="カードをめくる場面では、中央にカードを大きく表示し、演出として印象に残るように調整。"
            />

            <ImageCard
              src={images.playingTable}
              title="Playing Board"
              description="プレイヤーごとの場札、手札、勝利数アイコン、宣言数を一画面に整理。"
            />

            <ImageCard
              src={images.result}
              title="Result"
              description="勝者のカラーに応じたスカルアイコンを表示し、ゲームの終わりを華やかに演出。"
            />
          </div>
        </div>
      </section>

      <section className="relative px-5 py-20 md:px-10">
        <div className="absolute inset-x-0 top-1/2 h-96 -translate-y-1/2 bg-[radial-gradient(circle,rgba(255,80,120,0.12),transparent_65%)]" />

        <div className="relative mx-auto max-w-7xl">
          <SectionTitle eyebrow="RULE" title="基本ルール">
            BONE BLOOMは、伏せられたカードを読み合いながらチャレンジするブラフゲームです。
            花を集めるか、スカルを踏むか。相手の心理を読むことが勝利の鍵になります。
          </SectionTitle>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rules.map((rule) => (
              <motion.article
                key={rule.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/30"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-500/10 blur-xl" />

                <p className="mb-4 text-sm font-black tracking-[0.25em] text-amber-300">
                  STEP {rule.step}
                </p>

                <h3 className="text-xl font-black text-white">
                  {rule.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  {rule.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="FEATURES" title="こだわったポイント" />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/30"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-amber-400 text-black">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-black text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-300">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-8 shadow-2xl shadow-black/30"
          >
            <p className="mb-3 text-sm font-bold tracking-[0.35em] text-rose-300/90">
              ROLE
            </p>

            <h2 className="text-3xl font-black text-white">
              担当したこと
            </h2>

            <ul className="mt-6 space-y-4">
              {roles.map((role) => (
                <li key={role} className="flex gap-3 text-zinc-200">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-300 text-xs font-black text-black">
                    ✓
                  </span>

                  <span className="leading-7">
                    {role}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-rose-950/55 to-black/40 p-8 shadow-2xl shadow-black/30"
          >
            <p className="mb-3 text-sm font-bold tracking-[0.35em] text-rose-300/90">
              DEVELOPMENT
            </p>

            <h2 className="text-3xl font-black text-white">
              開発情報
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm font-bold text-zinc-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-black/30 p-5">
                <Users className="mb-3 text-amber-300" />
                <p className="text-3xl font-black">4</p>
                <p className="text-sm text-zinc-300">
                  人チーム開発
                </p>
              </div>

              <div className="rounded-2xl bg-black/30 p-5">
                <Wifi className="mb-3 text-amber-300" />
                <p className="text-3xl font-black">Online</p>
                <p className="text-sm text-zinc-300">
                  リアルタイム同期
                </p>
              </div>

              <div className="rounded-2xl bg-black/30 p-5">
                <Trophy className="mb-3 text-amber-300" />
                <p className="text-3xl font-black">UI</p>
                <p className="text-sm text-zinc-300">
                  演出・体験改善
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-amber-300/20 bg-gradient-to-r from-rose-950/70 via-black/60 to-amber-950/40 p-8 text-center shadow-2xl shadow-black/50 md:p-12">
          <h2 className="text-3xl font-black md:text-5xl">
            BONE BLOOMを遊ぶ
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-zinc-300">
            ブラウザからアクセスして、Room IDを共有するだけでオンライン対戦できます。
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={playUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-500 px-7 py-4 font-black text-black transition hover:-translate-y-1 hover:brightness-110"
            >
              Play Now <ExternalLink size={18} />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-white/15"
            >
              View Source <Code2 size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}