export default async function UserProfile({ params }: any) {
  const resolvedParams = await params;
  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen py-2">
      <h1>PRofile PaGe</h1>
      <p className="text-4xl text-red-600">{resolvedParams.id}</p>
    </div>
  );
}
