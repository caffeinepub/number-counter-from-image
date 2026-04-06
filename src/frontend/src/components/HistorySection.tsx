import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, Clock, LogIn, Package } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCountHistory } from "../hooks/useQueries";

function formatDate(timestampNs: bigint): string {
  const ms = Number(timestampNs / BigInt(1_000_000));
  const date = new Date(ms);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function HistorySection() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const { data: history, isLoading, isError } = useCountHistory();

  return (
    <section className="py-20 bg-secondary/30 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Count History
          </h2>
          <p className="text-muted-foreground text-base">
            Your past counting sessions and results.
          </p>
        </motion.div>

        {!identity ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            data-ocid="history.login_prompt.card"
            className="bg-card border border-border rounded-2xl p-10 text-center max-w-md mx-auto shadow-card"
          >
            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-2">
              Sign In to View History
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Your counting history is securely stored and accessible after sign
              in.
            </p>
            <Button
              data-ocid="history.login.button"
              onClick={login}
              disabled={
                loginStatus === "logging-in" || loginStatus === "initializing"
              }
              className="rounded-full bg-primary text-primary-foreground hover:opacity-90 shadow-orange gap-2"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </Button>
          </motion.div>
        ) : isLoading ? (
          <div
            data-ocid="history.loading_state"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-border shadow-card">
                <CardContent className="p-5">
                  <Skeleton className="h-6 w-16 mb-3 rounded-full" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-24 mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : isError ? (
          <div
            data-ocid="history.error_state"
            className="text-center py-10 text-muted-foreground"
          >
            Failed to load history. Please try again.
          </div>
        ) : !history || history.length === 0 ? (
          <div
            data-ocid="history.empty_state"
            className="bg-card border border-border rounded-2xl p-10 text-center max-w-md mx-auto shadow-card"
          >
            <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
              <Package className="w-7 h-7 text-muted-foreground/50" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-2">
              No History Yet
            </h3>
            <p className="text-sm text-muted-foreground">
              Upload an image and save your first count result.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item, index) => (
              <motion.div
                key={`history-${item.timestamp.toString()}-${index}`}
                data-ocid={`history.item.${index + 1}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <Card className="border-border shadow-card hover:shadow-elevated transition-shadow group">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-bold font-display">
                        {item.amount.toString()} pieces
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-sm text-foreground leading-relaxed line-clamp-2 mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDate(item.timestamp)}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
