/* @ts-self-types="./index.d.ts" */
import * as wasm from "./index_bg.wasm";
import { __wbg_set_wasm } from "./index_bg.js";

__wbg_set_wasm(wasm);
wasm.__wbindgen_start();
export {
    drop_sim, drop_sims, get_statistics, make_sim, run, volatility_simulation
} from "./index_bg.js";
