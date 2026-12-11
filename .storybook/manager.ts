import { addons } from "storybook/manager-api";

addons.setConfig({
  layoutCustomisations: {
    showPanel(state, defaultValue) {
      return state.storyId?.startsWith("design-token-") ? false : defaultValue;
    },
  },
});
