"use client";

type Props = {
  type: "yes" | "no";
  onRetry?: () => void;
};

const base =
  process.env.NODE_ENV === "production"
    ? "/from-me-with-love"
    : "";

export default function EndingScreen({
  type,
  onRetry,
}: Props) {
  if (type === "yes") {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="max-w-3xl text-center">

          <img
            src={`${base}/yes.jpg`}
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

          <p className="text-4xl font-light leading-relaxed">
            Я очень надеялась,
            что ты нажмёшь именно сюда.
          </p>

          <p className="mt-6 text-xl text-neutral-600">
            Тогда увидимся в четверг.
          </p>

          <p className="mt-2 text-xl text-neutral-600">
            В 18:00 я буду ждать тебя у дома.
          </p>

          <p className="mt-6 text-lg text-neutral-500">
            И обещаю сделать этот вечер особенным ✨
          </p>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">

        <img
          src={`${base}/no.jpg`}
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

        <p className="text-3xl font-light leading-relaxed">
          Мне кажется,
          этот вариант ответа работает неправильно.
        </p>

        <p className="mt-4 text-xl text-neutral-500">
          Попробуем ещё раз?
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
            shadow-md
          "
        >
          ❤️ Ладно, давай ещё раз
        </button>

      </div>
    </main>
  );
}