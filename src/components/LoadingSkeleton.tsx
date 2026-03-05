"use client";

export default function LoadingSkeleton() {
  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <div className="sm:w-72 flex-shrink-0">
                <div className="aspect-[2/3] bg-white/5 animate-pulse" />
              </div>
              <div className="flex-1 p-6 space-y-4">
                <div className="h-8 bg-white/10 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-white/5 rounded w-1/2 animate-pulse" />
                <div className="flex gap-2">
                  <div className="h-7 bg-white/5 rounded-full w-20 animate-pulse" />
                  <div className="h-7 bg-white/5 rounded-full w-24 animate-pulse" />
                  <div className="h-7 bg-white/5 rounded-full w-16 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <div className="h-4 bg-white/5 rounded w-full animate-pulse" />
                  <div className="h-4 bg-white/5 rounded w-full animate-pulse" />
                  <div className="h-4 bg-white/5 rounded w-3/4 animate-pulse" />
                </div>
                <div className="h-4 bg-white/5 rounded w-1/3 animate-pulse" />
                <div className="flex gap-2">
                  <div className="h-8 bg-white/5 rounded-lg w-24 animate-pulse" />
                  <div className="h-8 bg-white/5 rounded-lg w-28 animate-pulse" />
                  <div className="h-8 bg-white/5 rounded-lg w-20 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-5 bg-white/10 rounded w-2/3" />
              <div className="h-12 bg-white/5 rounded-xl w-1/2" />
              <div className="h-1.5 bg-white/5 rounded-full" />
              <div className="space-y-2">
                <div className="h-4 bg-white/5 rounded w-full" />
                <div className="h-4 bg-white/5 rounded w-5/6" />
                <div className="h-4 bg-white/5 rounded w-4/6" />
              </div>
              <div className="flex gap-2">
                <div className="h-7 bg-white/5 rounded-full w-20" />
                <div className="h-7 bg-white/5 rounded-full w-16" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
