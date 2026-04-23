import { BirthDateForm } from './components/Input/BirthDateForm';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif font-bold text-stone-800">
          생년월일시를 입력하시면
        </h2>
        <p className="text-lg text-stone-600">
          당신의 사주팔자를 알려드립니다.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <BirthDateForm />
      </div>

      <div className="text-center text-sm text-stone-500">
        <p>사주 보기는 양력(그레고리력) 기준으로 사주를 계산합니다.</p>
      </div>
    </div>
  );
}
