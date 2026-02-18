"use client";

import { Target, ListChecks, CheckCircle } from "lucide-react";

/**
 * EmptyState - AI Goal Planner welcome screen
 * Extracted from ChatMessagesView empty state section
 * Displays when no messages exist in the current session
 */
export function EmptyState(): React.JSX.Element {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center min-h-[60vh]">
      <div className="max-w-4xl w-full space-y-8">
        {/* Main header */}
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center border border-border">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center border border-border">
              <ListChecks className="w-6 h-6 text-blue-500" />
            </div>
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center border border-border">
              <CheckCircle className="w-6 h-6 text-purple-500" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">Acord to GX Converter</h1>
          <p className="text-xl text-muted-foreground"></p>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Seamlessly convert Acord standards to GX-compliant XML.
            Validate schemas, map data fields, and ensure compatibility with GX systems.
          </p>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="space-y-3">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mx-auto border border-border">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-primary">Acord Parsing</h3>
            <p className="text-sm text-muted-foreground">
              Intelligent parsing of Acord AL3 & XML standards
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mx-auto border border-border">
              <ListChecks className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-semibold text-blue-500">GX Conversion</h3>
            <p className="text-sm text-muted-foreground">
              Automated transformation to GX-compliant XML format
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mx-auto border border-border">
              <CheckCircle className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="font-semibold text-purple-500">Schema Validation</h3>
            <p className="text-sm text-muted-foreground">
              Real-time validation against GX schema definitions
            </p>
          </div>
        </div>

        {/* Try asking about section */}
        <div className="space-y-4">
          <p className="text-muted-foreground">Try asking about:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
              Convert Acord 125
            </span>
            <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
              Validate GX Schema
            </span>
            <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
              Map Policy Data
            </span>
            <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
              Check XML Compatibility
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
