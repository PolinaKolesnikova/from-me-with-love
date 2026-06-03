"use client";

type Props = {
  type: "yes" | "no";
  onRetry?: () => void;
};

export default function EndingScreen({
  type,
  onRetry,
}: Props) {
  if (type === "yes") {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="max-w-3xl text-center">

          <img
            src="/yes.jpg"
            alt=""
            className="
              mx-auto
              mb-8
              w-[320px]
              rounded-3xl
              shadow-xl
            "
          />

          <h1 className="text-5xl font-light mb-6">
            ❤️
          </h1>

          <p className="text-3xl font-light">
            Тогда увидимся в четверг.
          </p>

          <p className="mt-4 text-xl text-neutral-600">
            Буду ждать тебя у дома в 18:00
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">

        <img
          src="/no.jpg"
          alt=""
          className="
            mx-auto
            mb-8
            w-[320px]
            rounded-3xl
            shadow-xl
          "
        />

        <h1 className="text-5xl mb-5">
          😔
        </h1>

        <p className="text-3xl font-light">
          Очень жаль.
        </p>

        <button
          onClick={onRetry}
          className="
            mt-10
            rounded-full
            bg-pink-100
            px-10
            py-4
            text-lg
            hover:scale-105
            transition
          "
        >
          Передумать ❤️
        </button>

      </div>
    </main>
  );
}