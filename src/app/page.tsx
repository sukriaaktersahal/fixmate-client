// type definition for the health check response
type HealthResponse = {
  success: boolean;
  message: string;
  timestamp: string;
};

// function to fetch the backend connection status
async function getBackendStatus(): Promise<HealthResponse | null>{
  try{
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const response = await fetch(`${apiUrl}/api/health`,{
      cache: "no-store",
    });

    if(!response.ok){
      throw new Error("Backend request failed");
    }

    return await response.json();
  }catch(error){
    console.error("Backend connection error:", error);
    return null;
  }
}

// home function to display the backend connection status
export default async function Home(){
  const backend = await getBackendStatus();

  return(
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-white">
      <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center shadow-xl">
        <h1 className="mb-3 text-4xl font-bold">
          FixMate
        </h1>

        <p className="mb-8 text-slate-400">
          Smart Device & Home Appliance Repair Platform
        </p>

        <h2 className="mb-4 text-xl font-semibold">
          Backend Connection Status
        </h2>

        {backend?.success ? (
          <div className="rounded-xl border border-green-700 bg-green-950 p-5">
            <p className="text-lg font-semibold text-green-400">
              Backend Connected Successfully!
            </p>

            <p className="mt-2 text-sm text-green-200">
              {backend.message}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-red-700 bg-red-950 p-5">
            <p className="font-semibold text-red-400">
              Backend Connection Failed
            </p>

            <p className="mt-2 text-sm text-red-200">
              Please check if Express server is running.
            </p>
          </div>
        )}

        <p className="mt-8 text-xs text-slate-500">
          Built with Next.js, Express.js and MongoDB
        </p>
      </div>
    </main>
  );
}
