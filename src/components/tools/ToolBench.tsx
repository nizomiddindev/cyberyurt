"use client";

import { useEffect, useState } from "react";
import {
  BarList,
  FilterButton,
  Input,
  Notice,
  OutputBox,
  RangeInput,
  Stack,
  StrengthMeter,
  TextArea,
  ToolNavButton,
  ToolNavGroup,
  ToolPanel,
  ToolShell,
  VariantList,
} from "@/components/ui";
import {
  atbash,
  base64Decode,
  base64Encode,
  binaryDecode,
  binaryEncode,
  caesar,
  checkPassword,
  hexDecode,
  hexEncode,
  letterFrequency,
  morseDecode,
  morseEncode,
  reverseText,
  sha256,
  ToolError,
  urlDecode,
  urlEncode,
  vigenere,
  xorDecode,
  xorEncode,
} from "@/lib/tools/codecs";
import { useMessages } from "@/locales/client";

const GROUPS = [
  { id: "encodings", tools: ["base64", "hex", "binary", "url", "morse"] },
  { id: "ciphers", tools: ["caesar", "atbash", "vigenere", "xor", "reverse"] },
  { id: "analysis", tools: ["sha256", "frequency", "password"] },
] as const;

type ToolId = (typeof GROUPS)[number]["tools"][number];
type Mode = "encode" | "decode";

/** Tools with two directions. */
const TWO_WAY: Partial<Record<ToolId, Record<Mode, (text: string, key: string) => string>>> = {
  base64: { encode: base64Encode, decode: base64Decode },
  hex: { encode: hexEncode, decode: hexDecode },
  binary: { encode: binaryEncode, decode: binaryDecode },
  url: { encode: urlEncode, decode: urlDecode },
  morse: { encode: morseEncode, decode: morseDecode },
  vigenere: {
    encode: (text, key) => vigenere(text, key, false),
    decode: (text, key) => vigenere(text, key, true),
  },
  xor: { encode: xorEncode, decode: xorDecode },
};

const ONE_WAY: Partial<Record<ToolId, (text: string) => string>> = {
  atbash,
  reverse: reverseText,
};

const NEEDS_KEY: readonly ToolId[] = ["vigenere", "xor"];

export function ToolBench() {
  const t = useMessages().tools;
  const [tool, setTool] = useState<ToolId>("base64");
  const [mode, setMode] = useState<Mode>("decode");
  const [input, setInput] = useState("");
  const [key, setKey] = useState("");
  const [shift, setShift] = useState(3);
  const [password, setPassword] = useState("");
  const [hash, setHash] = useState<{ text: string; value: string } | null>(null);

  // SHA-256 is asynchronous in the browser; the result is kept with its input.
  useEffect(() => {
    if (tool !== "sha256" || !input) return;
    let cancelled = false;
    void sha256(input)
      .then((value) => {
        if (!cancelled) setHash({ text: input, value });
      })
      .catch(() => {
        // crypto.subtle is missing on pages without https; nothing to show then.
      });
    return () => {
      cancelled = true;
    };
  }, [tool, input]);

  function compute(): { value: string; error: string | null } {
    if (!input) return { value: "", error: null };
    try {
      if (tool === "caesar") return { value: caesar(input, shift), error: null };
      if (tool === "sha256") {
        return { value: hash?.text === input ? hash.value : "", error: null };
      }
      const twoWay = TWO_WAY[tool];
      if (twoWay) return { value: twoWay[mode](input, key), error: null };
      const oneWay = ONE_WAY[tool];
      if (oneWay) return { value: oneWay(input), error: null };
    } catch (err) {
      if (err instanceof ToolError) return { value: "", error: t.errors[err.code] };
      return { value: "", error: t.errors.generic };
    }
    return { value: "", error: null };
  }

  const result = compute();
  const hasDirections = Boolean(TWO_WAY[tool]);

  const textInput = (
    <TextArea
      id="tool-input"
      label={t.input}
      placeholder={t.inputPlaceholder}
      value={input}
      onChange={setInput}
    />
  );

  const output = (
    <OutputBox
      label={t.output}
      value={result.value}
      error={result.error}
      copyLabel={t.copy}
      copiedLabel={t.copied}
      reuseLabel={t.reuse}
      onReuse={setInput}
    />
  );

  function renderBody() {
    if (tool === "password") {
      const report = checkPassword(password);
      return (
        <Stack gap="md">
          <Notice>{t.passwordWarning}</Notice>
          <Input
            id="tool-password"
            label={t.passwordLabel}
            type="text"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {password ? (
            <StrengthMeter
              score={report.score}
              label={t.strength[report.score]}
              detail={`${report.length} ${t.chars} · ${report.bits} ${t.bits}`}
              issues={report.issues.map((issue) => t.passwordIssues[issue])}
            />
          ) : null}
        </Stack>
      );
    }

    if (tool === "frequency") {
      const counts = letterFrequency(input);
      return (
        <Stack gap="md">
          {textInput}
          {counts.length > 0 ? (
            <BarList
              items={counts.map((c) => ({
                key: c.letter,
                value: c.count,
                share: c.share,
                label: `${c.count} (${(c.share * 100).toFixed(1)}%)`,
              }))}
            />
          ) : null}
        </Stack>
      );
    }

    if (tool === "caesar") {
      return (
        <Stack gap="md">
          {textInput}
          <RangeInput id="tool-shift" label={t.shift} min={0} max={25} value={shift} onChange={setShift} />
          {output}
          {input ? (
            <VariantList
              label={t.allShifts}
              activeKey={shift}
              onPick={setShift}
              items={Array.from({ length: 25 }, (_, i) => ({
                key: i + 1,
                text: caesar(input, i + 1),
              }))}
            />
          ) : null}
        </Stack>
      );
    }

    return (
      <Stack gap="md">
        {hasDirections ? (
          <Stack direction="row" gap="sm">
            <FilterButton
              label={t.decode}
              active={mode === "decode"}
              onClick={() => setMode("decode")}
            />
            <FilterButton
              label={t.encode}
              active={mode === "encode"}
              onClick={() => setMode("encode")}
            />
          </Stack>
        ) : null}
        {textInput}
        {NEEDS_KEY.includes(tool) ? (
          <Input
            id="tool-key"
            label={t.key}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={key}
            onChange={(event) => setKey(event.target.value)}
          />
        ) : null}
        {output}
      </Stack>
    );
  }

  return (
    <ToolShell
      nav={GROUPS.map((group) => (
        <ToolNavGroup key={group.id} label={t.groups[group.id]}>
          {group.tools.map((id) => (
            <ToolNavButton
              key={id}
              label={t.items[id].name}
              active={id === tool}
              onClick={() => setTool(id)}
            />
          ))}
        </ToolNavGroup>
      ))}
    >
      <ToolPanel key={tool} title={t.items[tool].name} info={t.items[tool].info}>
        {renderBody()}
      </ToolPanel>
    </ToolShell>
  );
}
