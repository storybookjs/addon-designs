import React from "react";
import { addons, types, useParameter } from "storybook/manager-api";
import { AddonPanel } from "storybook/internal/components";

import { AddonName, PanelName, ParameterName } from "../constants";
import { ErrorBoundary } from "./components/ErrorBoundary";
import type { Config } from "../config";

import { Wrapper } from "./containers/Wrapper";

const DEFAULT_TAB_NAME = "Design";

export function register() {
  addons.register(AddonName, (api) => {
    const title = function () {
      const param = useParameter<Config | Config[] | undefined>(ParameterName);

      if (!param) {
        return DEFAULT_TAB_NAME;
      }

      // As the addon shows an additional tab panel, it's better not to
      // use any of items' name.
      if (Array.isArray(param)) {
        return param.length > 0
          ? `${DEFAULT_TAB_NAME} (${param.length})`
          : DEFAULT_TAB_NAME;
      }

      return (param.name || DEFAULT_TAB_NAME) + " (1)";
    };

    addons.add(PanelName, {
      type: types.PANEL,
      title,
      paramKey: ParameterName,
      render({ active }) {
        return (
          <AddonPanel active={!!active}>
            <ErrorBoundary>
              <Wrapper active={!!active} />
            </ErrorBoundary>
          </AddonPanel>
        );
      },
    });
  });
}
