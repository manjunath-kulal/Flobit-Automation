import { CheckCircle2, Clock, Zap, TrendingUp, Activity, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

export function DashboardMockup() {
  return (
    <div className="relative mx-auto max-w-6xl group">
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Main dashboard container */}
      <div className="relative rounded-xl border border-border bg-background shadow-2xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.01]">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3 bg-muted/20">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-muted" />
            <div className="h-2.5 w-2.5 rounded-full bg-muted" />
            <div className="h-2.5 w-2.5 rounded-full bg-muted" />
          </div>
          <div className="mx-auto flex-1 max-w-sm hidden sm:block">
            <div className="rounded-md bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground text-center">
              app.flowbit.ai/dashboard
            </div>
          </div>
        </div>

        {/* Dashboard content */}
        <div className="bg-background">
          {/* Header */}
          <div className="border-b border-border px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base">Workflow Dashboard</h3>
                <p className="text-sm text-muted-foreground hidden sm:block">Monitor your automated tasks</p>
              </div>
              <div className="flex items-center gap-2 hidden sm:flex">
                <div className="h-8 w-20 rounded bg-muted" />
                <div className="h-8 w-8 rounded-full bg-muted" />
              </div>
            </div>
          </div>

          {/* Main content grid */}
          <div className="p-6 space-y-4">
            {/* Stats grid - 2 cols on mobile, 4 on desktop */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
              <StatCard
                icon={<CheckCircle2 className="h-4 w-4 lg:h-5 lg:w-5 text-green-500" />}
                label="Completed"
                value="1,247"
                change="+12%"
                positive
                mobile
              />
              <StatCard
                icon={<Clock className="h-4 w-4 lg:h-5 lg:w-5 text-blue-500" />}
                label="Time Saved"
                value="164h"
                change="+8%"
                positive
                mobile
              />
              <StatCard
                icon={<Zap className="h-4 w-4 lg:h-5 lg:w-5 text-yellow-500" />}
                label="Active"
                value="34"
                change="+3"
                positive
                mobile
              />
              <StatCard
                icon={<Activity className="h-4 w-4 lg:h-5 lg:w-5 text-purple-500" />}
                label="Efficiency"
                value="94%"
                change="+2%"
                positive
                mobile
              />
            </div>

            {/* Activity chart area */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-sm">Workflow Activity</h4>
                  <p className="text-xs text-muted-foreground hidden sm:block">Last 7 days</p>
                </div>
                <div className="flex gap-2 hidden sm:flex">
                  <div className="h-6 w-16 rounded bg-muted" />
                  <div className="h-6 w-16 rounded bg-muted" />
                </div>
              </div>
              
              {/* Mock chart */}
              <div className="flex items-end justify-between gap-2 h-32">
                {[40, 70, 45, 85, 65, 90, 75].map((height, i) => (
                  <motion.div 
                    key={i} 
                    className="flex-1 flex flex-col items-center gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <div
                      className="w-full rounded-t bg-primary/20 transition-all hover:bg-primary/30 cursor-pointer hover:scale-105"
                      style={{ height: `${height}%` }}
                    />
                    <div className="text-xs text-muted-foreground hidden sm:block">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                    </div>
                    <div className="text-xs text-muted-foreground sm:hidden">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent activity list */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h4 className="text-sm mb-4">Recent Workflows</h4>
              <div className="space-y-3">
                {[
                  { name: "Customer Onboarding", status: "completed", time: "2 min ago" },
                  { name: "Data Processing Pipeline", status: "running", time: "5 min ago" },
                  { name: "Email Campaign Sync", status: "completed", time: "12 min ago" },
                ].map((workflow, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`h-2 w-2 rounded-full flex-shrink-0 ${workflow.status === 'completed' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm truncate">{workflow.name}</p>
                        <p className="text-xs text-muted-foreground">{workflow.time}</p>
                      </div>
                    </div>
                    <div className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0 hidden sm:block ${
                      workflow.status === 'completed' 
                        ? 'bg-green-500/10 text-green-600 dark:text-green-400' 
                        : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                    }`}>
                      {workflow.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}

function StatCard({ 
  icon, 
  label, 
  value, 
  change, 
  positive,
  mobile
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  change: string; 
  positive?: boolean;
  mobile?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-primary/50 cursor-pointer">
      <div className="flex items-center justify-between mb-2">
        <div className="rounded-md bg-muted/50 p-2 transition-colors duration-300 hover:bg-primary/10">
          {icon}
        </div>
        <span className={`text-xs ${positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {change}
        </span>
      </div>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-xl">{value}</p>
    </div>
  );
}
