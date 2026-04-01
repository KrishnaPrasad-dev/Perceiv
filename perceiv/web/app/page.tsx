"use client";

import { ImageAnalyzer } from "@/components/ImageAnalyzer";
import { Navbar } from "@/components/Navbar";
import { TextAnalyzer } from "@/components/TextAnalyzer";
import DotGrid from "@/src/component/DotGrid";
import { Search, Sparkles } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="pointer-events-none fixed inset-0 z-0">
        <DotGrid
          dotSize={4}
          gap={22}
          baseColor="#1a2b45"
          activeColor="#38bdf8"
          proximity={120}
          speedTrigger={80}
          shockRadius={240}
          shockStrength={4}
          resistance={700}
          returnDuration={1.3}
        />
      </div>
      <main className="relative mx-auto max-w-7xl px-4 pt-24 md:px-8 md:pt-28">
        <div className="mb-10 space-y-4">
          <h1 className="z-10 text-3xl font-bold text-foreground md:text-4xl">
            Detect Misinformation
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
            Analyze news articles, images, and sources with AI-powered forensics. Get instant trust scores, detect
            deepfakes, and cross-reference reporting outlets.
          </p>
        </div>

        <Tabs.Root defaultValue="text" className="relative z-10 space-y-6">
          <Tabs.List className="inline-flex gap-2 rounded-lg border border-border/40 bg-card/25 p-1 backdrop-blur-xl">
            <Tabs.Trigger
              value="text"
              className="flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-muted-foreground transition data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Search className="h-4 w-4" />
              Text Analysis
            </Tabs.Trigger>
            <Tabs.Trigger
              value="image"
              className="flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-muted-foreground transition data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Sparkles className="h-4 w-4" />
              Image Detection
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="text">
            <TextAnalyzer />
          </Tabs.Content>
          <Tabs.Content value="image">
            <ImageAnalyzer />
          </Tabs.Content>
        </Tabs.Root>
      </main>
    </>
  );
}
