/** @jsx jsx */
import { FC, useEffect, useMemo, useState } from "react";
import { jsx } from "storybook/theming/emotion";
import { useParameter } from "storybook/manager-api";

import { Config } from "../../config";
import { ParameterName } from "../../constants";

import { Wrapper as Pure } from "../components/Wrapper";

interface Props {
  active: boolean;
}

function serializeConfig(value: unknown): string {
  if (value === undefined) {
    return "undefined";
  }
  if (value === null || typeof value !== "object") {
    return typeof value === "function" || typeof value === "symbol"
      ? String(value)
      : JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(serializeConfig).join(",")}]`;
  }
  const entries = Object.entries(value)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => a.localeCompare(b));
  return `{${entries
    .map(([k, v]) => `${JSON.stringify(k)}:${serializeConfig(v)}`)
    .join(",")}}`;
}

export const Wrapper: FC<Props> = ({ active }) => {
  const config = useParameter(ParameterName) as Config | Config[] | undefined;
  const configKey = useMemo(() => serializeConfig(config), [config]);

  // Whether the addon panel has been visible to a user with the config.
  const [onceRevealed, setOnceRevealed] = useState(active);

  // When a user navigates to another story or updates a story parameter,
  // sync `onceRevealed` to `active`.
  useEffect(() => {
    setOnceRevealed(active);
  }, [configKey]);

  // When a user enters the "Design" tab, mark the addon panel "once revealed".
  useEffect(() => {
    if (active) {
      setOnceRevealed(true);
    }
  }, [active]);

  // If a user has not entered the "Design" tab for the current story yet,
  // do not render panel contents. This makes loading embeds explicit and
  // prevents embedded sites from obtaining viewport (iframe) size behind,
  // which often leads to incorrect measurements.
  if (!onceRevealed) {
    return null;
  }

  return <Pure key={configKey} config={config} />;
};

export default Wrapper;
