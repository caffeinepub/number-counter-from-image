import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  AlertCircle,
  CheckCircle2,
  ImageIcon,
  Loader2,
  RefreshCw,
  Save,
  Upload,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import type { CountResultInput } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCountPieces, useSaveCountResult } from "../hooks/useQueries";

export function UploadSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropzoneRef = useRef<HTMLDivElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [result, setResult] = useState<CountResultInput | null>(null);

  const { identity, login, loginStatus } = useInternetIdentity();
  const countMutation = useCountPieces();
  const saveMutation = useSaveCountResult();

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    setSelectedFile(file);
    setResult(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect],
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFileSelect(file);
    },
    [handleFileSelect],
  );

  const handleCount = useCallback(async () => {
    if (!selectedFile) return;

    const arrayBuffer = await selectedFile.arrayBuffer();
    const imageData = new Uint8Array(arrayBuffer);
    const mimeType = selectedFile.type;

    countMutation.mutate(
      { imageData, mimeType },
      {
        onSuccess: (data) => {
          setResult(data);
          toast.success(`Count complete! Found ${data.amount} pieces.`);
        },
        onError: (err) => {
          toast.error("Failed to count pieces. Please try again.");
          console.error(err);
        },
      },
    );
  }, [selectedFile, countMutation]);

  const handleSave = useCallback(() => {
    if (!result) return;
    if (!identity) {
      toast.error("Please sign in to save results.");
      return;
    }
    saveMutation.mutate(result, {
      onSuccess: () => {
        toast.success("Result saved to history!");
      },
      onError: () => {
        toast.error("Failed to save result.");
      },
    });
  }, [result, identity, saveMutation]);

  const handleReset = useCallback(() => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    countMutation.reset();
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [countMutation]);

  const isLoading = countMutation.isPending;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Count Your Pieces
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Upload a photo and let AI do the counting for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Upload / Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="shadow-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg text-foreground">
                  Upload Your Image
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!previewUrl ? (
                  // Dropzone — outer div handles drag events, inner button handles click
                  <div
                    ref={dropzoneRef}
                    data-ocid="upload.dropzone"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-all
                      ${
                        isDragOver
                          ? "border-primary bg-accent/40 scale-[1.01]"
                          : "border-dashed-border bg-secondary/40"
                      }
                    `}
                  >
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Upload: click or drag and drop an image here"
                      className="absolute inset-0 w-full h-full rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    />
                    <div className="relative pointer-events-none flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                        <Upload className="w-7 h-7 text-primary" />
                      </div>
                      <p className="font-semibold text-foreground text-base mb-1">
                        Upload Your Image
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Drag &amp; drop or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground/70">
                        PNG, JPG, WEBP supported
                      </p>
                    </div>
                  </div>
                ) : (
                  // Preview
                  <div className="space-y-3">
                    <div className="rounded-xl overflow-hidden aspect-[4/3] bg-secondary relative">
                      <img
                        src={previewUrl}
                        alt="Parts selected for counting"
                        className="w-full h-full object-cover"
                      />
                      {isLoading && (
                        <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                          <div
                            data-ocid="upload.loading_state"
                            className="bg-card rounded-xl px-5 py-4 text-center shadow-elevated"
                          >
                            <Loader2 className="w-7 h-7 text-primary animate-spin mx-auto mb-2" />
                            <p className="text-sm font-semibold text-foreground">
                              Counting pieces…
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              This may take a few seconds
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        data-ocid="upload.count_pieces.button"
                        onClick={handleCount}
                        disabled={isLoading}
                        className="flex-1 rounded-full bg-primary text-primary-foreground hover:opacity-90 shadow-orange font-semibold gap-2"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Analyzing…
                          </>
                        ) : (
                          <>
                            <ImageIcon className="w-4 h-4" />
                            Count Pieces
                          </>
                        )}
                      </Button>
                      <Button
                        data-ocid="upload.reset.button"
                        variant="outline"
                        onClick={handleReset}
                        disabled={isLoading}
                        className="rounded-full gap-1.5"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Reset
                      </Button>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  data-ocid="upload.input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileInputChange}
                />

                {!previewUrl && (
                  <Button
                    data-ocid="upload.browse.button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full mt-3 rounded-full border-border"
                  >
                    Browse Files
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-card border-border min-h-[400px] flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg text-foreground">
                  Detection Results
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <AnimatePresence mode="wait">
                  {!result && !isLoading && (
                    <motion.div
                      key="empty"
                      data-ocid="results.empty_state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col items-center justify-center text-center py-10"
                    >
                      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                        <ImageIcon className="w-8 h-8 text-muted-foreground/50" />
                      </div>
                      <p className="text-muted-foreground font-medium">
                        Upload an image to see results
                      </p>
                      <p className="text-sm text-muted-foreground/70 mt-1">
                        Your count will appear here
                      </p>
                    </motion.div>
                  )}

                  {isLoading && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col items-center justify-center text-center py-10 gap-4"
                    >
                      <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                      <div>
                        <p className="font-semibold text-foreground">
                          AI is counting…
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Analyzing every piece in your image
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {result && (
                    <motion.div
                      key="result"
                      data-ocid="results.success_state"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex-1 flex flex-col"
                    >
                      {/* Big count number */}
                      <div className="text-center py-6 bg-accent/50 rounded-xl mb-4">
                        <motion.div
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            delay: 0.1,
                          }}
                          className="text-7xl font-bold font-display text-primary leading-none"
                        >
                          {result.amount.toString()}
                        </motion.div>
                        <p className="text-sm font-medium text-muted-foreground mt-2">
                          pieces detected
                        </p>
                      </div>

                      <div className="flex items-start gap-3 bg-secondary/60 rounded-xl p-4 mb-4">
                        <CheckCircle2 className="w-5 h-5 text-success mt-0.5 shrink-0" />
                        <p className="text-sm text-foreground leading-relaxed">
                          {result.description}
                        </p>
                      </div>

                      <Separator className="mb-4" />

                      {/* Save button */}
                      {identity ? (
                        <Button
                          data-ocid="results.save.button"
                          onClick={handleSave}
                          disabled={
                            saveMutation.isPending || saveMutation.isSuccess
                          }
                          className="w-full rounded-full bg-primary text-primary-foreground hover:opacity-90 shadow-orange font-semibold gap-2"
                        >
                          {saveMutation.isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Saving…
                            </>
                          ) : saveMutation.isSuccess ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              Saved!
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4" />
                              Save Result
                            </>
                          )}
                        </Button>
                      ) : (
                        <div
                          data-ocid="results.login_prompt.card"
                          className="rounded-xl border border-border p-4 text-center"
                        >
                          <AlertCircle className="w-5 h-5 text-primary mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground mb-3">
                            Sign in to save your results to history
                          </p>
                          <Button
                            data-ocid="results.login.button"
                            onClick={login}
                            disabled={
                              loginStatus === "logging-in" ||
                              loginStatus === "initializing"
                            }
                            size="sm"
                            className="rounded-full bg-primary text-primary-foreground hover:opacity-90"
                          >
                            Sign In
                          </Button>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {countMutation.isError && (
                    <motion.div
                      key="error"
                      data-ocid="results.error_state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1 flex flex-col items-center justify-center text-center py-10"
                    >
                      <AlertCircle className="w-10 h-10 text-destructive mb-3" />
                      <p className="font-semibold text-foreground">
                        Analysis failed
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Please try again with a clearer image.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
