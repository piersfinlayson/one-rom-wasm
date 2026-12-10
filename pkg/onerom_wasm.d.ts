/* tslint:disable */
/* eslint-disable */
/**
 * A ROM slot whose layout uses a reserved pin, from
 * [`gen_slots_using_reserved_pins`].
 */
export interface WasmReservedPinInUse {
    /**
     * The slot's index among ROM slots, plugins not counted.
     */
    slot: number;
    /**
     * The pin's silkscreen label, for example "X1".
     */
    pin: string;
}

/**
 * A ROM's file in a [`WasmLoaded`].
 */
export interface WasmLoadedFile {
    /**
     * The file's name, which the config's `file` contains.
     */
    name: string;
    /**
     * The ROM's slot, numbered from 0 not counting plugins. `None` for a
     * plugin.
     */
    slot: number | undefined;
    /**
     * The ROM's index within its slot.
     */
    chip: number;
}

/**
 * A plugin's resolved display information, as returned to JavaScript.
 *
 * `label` is always present and displayable: the manifest display name for an
 * official plugin, or the file stem for a local/sideloaded one. `official`
 * distinguishes the two. `version` and `description` are populated only for an
 * official plugin, and only when its release manifest was reachable.
 */
export interface WasmPluginLabel {
    /**
     * Human-readable label (manifest display name, or file stem).
     */
    label: string;
    /**
     * The image source the device recorded (echoed back for display).
     */
    source: string;
    /**
     * Whether this is an official (images.onerom.org manifest) plugin.
     */
    official: boolean;
    /**
     * Version, for official plugins only.
     */
    version: string | undefined;
    /**
     * Description, for official plugins only (when the manifest was reachable).
     */
    description: string | undefined;
}

/**
 * A section of a [`FlashLayout`].
 */
export interface FlashSection {
    /**
     * What the section holds.
     */
    kind: FlashSectionKind;
    /**
     * A slot's index in `slot_sizes`. `None` for any other section.
     */
    slot: number | undefined;
    /**
     * The section's start in bytes from the start of the first chip. The
     * second chip follows the first.
     */
    offset: number;
    /**
     * The section's length in bytes.
     */
    len: number;
}

/**
 * A selectable ROM image file format, for building the format picker.
 *
 * `value` is the string the config's `format` field expects (e.g. `"binary"`,
 * `"ihex"`); `label` is the human-readable name; `is_default` marks the format
 * used when none is specified (raw binary). Enumerated from `onerom-gen`, so a
 * new format added there appears here - and in the UI - with no further work.
 */
export interface FileFormatInfo {
    value: string;
    label: string;
    is_default: boolean;
}

/**
 * A setting that couldn't be loaded into a [`WasmLoaded`]'s config.
 */
export interface WasmLoadedProblem {
    /**
     * `chip_select` for a slot's chip-select settings, `override` for a
     * firmware override, `other` for anything else.
     */
    kind: string;
    /**
     * The setting that couldn't be loaded, for example `Slot 3's chip-select
     * settings`.
     */
    text: string;
    /**
     * The chip set it's in, counting plugins.
     */
    set: number | undefined;
}

/**
 * A single ROM or plugin entry in a [`DeviceSummary`].
 */
export interface RomSummary {
    /**
     * Display label: "filename (ROM type)" where the firmware recorded a
     * filename, else the ROM type on its own.
     *
     * Plugins carry just their filename or URL: their type is always one of
     * the plugin types, which adds nothing beside a resolved plugin name.
     */
    label: string;
    /**
     * Whether this entry's slot is the one currently being served.
     */
    active: boolean;
    /**
     * User-facing ROM number (plugins excluded); `None` for plugins.
     */
    index: number | undefined;
}

/**
 * Address pin mapping
 */
export interface AddressPin {
    line: number;
    pin: number;
}

/**
 * Basic MCU information structure
 */
export interface McuInfo {
    name: string;
    family: string;
    flash_kb: number;
    ram_kb: number;
    ccm_ram_kb: number | undefined;
    max_sysclk_mhz: number;
    supports_usb_dfu: boolean;
    supports_banked_roms: boolean;
    supports_multi_rom_sets: boolean;
}

/**
 * Control line mapping
 */
export interface ControlLine {
    name: string;
    pin: number;
    cs_type: string;
}

/**
 * Data pin mapping
 */
export interface DataPin {
    line: number;
    pin: number;
}

/**
 * Detailed ROM type information structure
 */
export interface ChipTypeInfo {
    name: string;
    aliases: string[];
    chip_function: string;
    is_plugin: boolean;
    is_supported: boolean;
    bit_modes: number[];
    size_bytes: number;
    chip_pins: number;
    num_addr_lines: number;
    address_pins: AddressPin[];
    data_pins: DataPin[];
    control_lines: ControlLine[];
    programming_pins: ProgrammingPin[] | undefined;
    power_pins: PowerPin[];
}

/**
 * License
 */
export interface WasmLicense {
    id: number;
    file_id: number;
    url: string;
}

/**
 * One ROM PCB/Board information structure
 */
export interface BoardInfo {
    name: string;
    description: string;
    mcu_family: string;
    chip_pins: number;
    data_pins: number[];
    addr_pins: number[];
    sel_pins: number[];
    pin_status: number;
    pin_x1: number | undefined;
    pin_x2: number | undefined;
    port_data: string;
    port_addr: string;
    port_cs: string;
    port_sel: string;
    port_status: string;
    sel_jumper_pulls: number[];
    x_jumper_pull: number;
    has_usb: boolean;
    supports_multi_chip_sets: boolean;
    board_sizes: string[];
    jumper_header: JumperHeaderInfo | undefined;
}

/**
 * One column of the jumper header
 */
export interface HeaderColumnInfo {
    /**
     * Absolute column position, 1-based from the board's left edge
     */
    col: number;
    /**
     * Top-row pad: role tokens (e.g. `["sel_c","swclk"]`) or `["np"]`/`["nc"]`
     */
    row1: string[];
    /**
     * Bottom-row pad
     */
    row2: string[];
    /**
     * Optional third-row pad (X pins), present only where one exists
     */
    row3: string[] | undefined;
}

/**
 * One flash operation from [`flash_plan`].
 */
export type FlashStepJs = { op: "erase"; addr: number; len: number } | { op: "write"; addr: number; offset: number; len: number };

/**
 * Physical jumper-header descriptor (mirrors `onerom_config::hw::JumperHeader`)
 */
export interface JumperHeaderInfo {
    /**
     * Columns present on the header, in ascending `col` order. Absent columns
     * are omitted, so present columns keep their absolute drawn position.
     */
    columns: HeaderColumnInfo[];
}

/**
 * Power pin mapping
 */
export interface PowerPin {
    name: string;
    pin: number;
}

/**
 * Programming pin mapping
 */
export interface ProgrammingPin {
    name: string;
    pin: number;
    read_state: string;
}

/**
 * Specification for a file that needs to be retrieved and added to the builder
 */
export interface WasmFileSpec {
    id: number;
    source: string;
    extract: string | undefined;
    size_handling: string;
    chip_type: string;
    description: string | undefined;
    rom_size: number;
    set_id: number;
    cs1: string | undefined;
    cs2: string | undefined;
    cs3: string | undefined;
    set_type: string;
    set_description: string | undefined;
}

/**
 * The byte order of a 16-bit ROM image found from its first bytes.
 */
export interface ByteOrderInfo {
    /**
     * Whether the image requires the `swap_bytes` transform for One ROM to
     * serve it correctly. True where it is stored high byte first.
     */
    needs_swap_bytes: boolean;
    /**
     * What identified the order such as "an Amiga ROM header".
     */
    evidence: string;
}

/**
 * The compatible release chosen for a plugin, as returned to JavaScript.
 *
 * Carries everything the web build path needs: the version to display, the
 * SHA-256 for JS-side verification, and the fully-resolved binary URL to place
 * into the config and fetch.
 */
export interface WasmPluginRelease {
    version: string;
    sha256: string;
    url: string;
    min_fw_version: string;
}

/**
 * The member of the One ROM family a [`DeviceSummary`] describes.
 */
export type Firmware = "onerom" | "lab";

/**
 * Web-focused summary of a parsed One ROM device.
 *
 * Everything the browser tool needs to render the device panel, flattened
 * across both firmware generations. `dump` carries the full parse as JSON for
 * the details view.
 */
export interface DeviceSummary {
    /**
     * The firmware found, or `None` where it isn't recognised.
     */
    firmware: Firmware | undefined;
    /**
     * Firmware version, "major.minor.patch".
     */
    version: string | undefined;
    /**
     * MCU name (e.g. "RP2350", "F411RE").
     */
    mcu: string | undefined;
    /**
     * Board model ("fire" / "ice").
     */
    model: string | undefined;
    /**
     * Hardware revision / board name (e.g. "fire-28-c").
     */
    hw_rev: string | undefined;
    /**
     * True if the firmware parsed with non-fatal errors.
     */
    corrupt: boolean;
    /**
     * Human-readable non-fatal parse errors.
     */
    parse_errors: string[];
    /**
     * Whether the device can run One ROM firmware over USB (has the USB
     * system plugin).
     */
    can_run: boolean;
    /**
     * Whether runtime info was present (device was running when read).
     * Requires RAM to have been supplied; always false for a flash-only parse.
     */
    running: boolean;
    /**
     * The board's size, "M" or "L". A board recording another size, or none,
     * is "M". `None` for One ROM Lab, for an image file and where
     * `parse_firmware` is called without `otp_cb`.
     */
    board_size: string | undefined;
    /**
     * The board size the device records: "M", "L", "other" or "unknown".
     * "unknown" covers firmware that doesn't record a size, a size this build
     * doesn't know and a size that couldn't be read. `None` where
     * `board_size` is.
     */
    recorded_board_size: string | undefined;
    /**
     * The board type the board's current commissioning instance records, such
     * as "fire-40-a". Text that isn't a known board type has its control
     * characters escaped. `None` where OTP doesn't have a current instance or
     * couldn't be read, for One ROM Lab, for an image file and where
     * `parse_firmware` is called without `otp_cb`.
     */
    commissioned_board: string | undefined;
    /**
     * The reserved pins' silkscreen labels, for example `["SEL_C", "X1"]`.
     * `None` where the metadata predates reserved pins or wasn't read, and
     * for One ROM Lab.
     */
    reserved_pins: string[] | undefined;
    /**
     * Plugin entries (system, user), in slot order.
     */
    plugins: RomSummary[];
    /**
     * User ROM entries, in slot order.
     */
    roms: RomSummary[];
    /**
     * For pre-v0.5.0 original firmware read from a partial dump: the full chip
     * size to re-read, in bytes. `None` otherwise.
     */
    full_reread_size: number | undefined;
    /**
     * Full parse serialised as JSON, for the details view. Externally tagged
     * by format (`Original` / `Schema`), or `"Lab"` for One ROM Lab.
     */
    dump: string;
}

/**
 * What a [`FlashSection`] holds.
 */
export type FlashSectionKind = "firmware" | "slot" | "unused";

/**
 * Where a build places the firmware and each slot, for the Builder's
 * capacity bar.
 */
export interface FlashLayout {
    /**
     * The first chip's length plus the second chip's, where the board has
     * one.
     */
    total: number;
    /**
     * The sections, in flash order.
     */
    sections: FlashSection[];
    /**
     * The first slot that fits neither chip. `sections` then holds only the
     * slots before it.
     */
    does_not_fit: number | undefined;
}


/**
 * The catalogue of available plugins, with every plugin's releases loaded.
 *
 * Constructed by [`plugin_catalog`] (which fetches the manifests through the
 * JS callback). Once built, [`PluginCatalog::plugins`] fills the dropdowns and
 * [`PluginCatalog::newest_compatible`] answers per-selection compatibility
 * queries entirely in memory, with no further fetching.
 */
export class PluginCatalog {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * The newest release of `name` compatible with firmware `fw`, or `null`.
     *
     * `fw` is a `major.minor.patch` string (the firmware version being built
     * for). Returns [`WasmPluginRelease`] on success, or JS `null` when the
     * plugin has no release compatible with `fw`. Errors only if the plugin
     * name is unknown or `fw` is malformed.
     */
    newest_compatible(name: string, fw: string): any;
    /**
     * All plugins, each with its loaded releases, as a JS array.
     *
     * Each element has `name`, `plugin_type` (`"system_plugin"`/`"user_plugin"`),
     * `display_name`, `description`, and `releases` (each with `version`,
     * `sha256`, `min_fw_version`, `incompatible_from`, ...).
     */
    plugins(): any;
}

export class ValuePrettyPair {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    readonly pretty: string;
    readonly value: string;
}

/**
 * Version information for the various components
 */
export class VersionInfo {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    readonly metadata_version: string;
    readonly onerom_config: string;
    readonly onerom_gen: string;
    readonly onerom_wasm: string;
    readonly sdrr_fw_parser: string;
}

/**
 * Builder for generating firmware images
 */
export class WasmGenBuilder {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
}

/**
 * Result of building a firmware image: (metadata_json, firmware_image)
 */
export class WasmImages {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    readonly firmware_images: Uint8Array;
    readonly metadata: Uint8Array;
}

/**
 * A One ROM or image file loaded into the config that builds it and the bytes
 * of every ROM it serves.
 */
export class WasmLoaded {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * The board's name, for example `fire-24-f`.
     */
    board(): string;
    /**
     * The board's [`BoardSize`] name where known. For a file it's the
     * smallest size the image fits.
     */
    board_size(): string | undefined;
    /**
     * The config as JSON. A chip with bytes has a file's name as its `file`,
     * and a published plugin is listed by name.
     */
    config_json(): string;
    /**
     * The bytes of the file named `name`.
     */
    file(name: string): Uint8Array | undefined;
    /**
     * Each ROM's file, in config order.
     */
    files(): WasmLoadedFile[];
    /**
     * The settings the config couldn't recover.
     */
    problems(): WasmLoadedProblem[];
    /**
     * The firmware version, `major.minor.patch`.
     */
    version(): string;
}

/**
 * Accept a license for a specific file ID
 */
export function accept_license(builder: WasmGenBuilder, license: WasmLicense): void;

/**
 * Return detailed information about a specific PCB/Board
 */
export function board_info(name: string): BoardInfo;

/**
 * Return a list of supported PCBs/Boards
 */
export function boards(): string[];

/**
 * Get a list of boards for a specific MCU family
 */
export function boards_for_mcu_family(family_name: string): ValuePrettyPair[];

/**
 * Find the byte order of a 16-bit ROM image from its first bytes.
 *
 * `data` is a raw binary image. An Intel HEX or S-record file matches
 * nothing. `undefined` where nothing is recognised or the checks disagree.
 */
export function byte_order(data: Uint8Array | number[]): ByteOrderInfo | undefined;

/**
 * Return a list of all aliases for all chip types
 */
export function chip_type_aliases(): string[];

/**
 * Return detailed information about a specific ROM type
 */
export function chip_type_info(name: string): ChipTypeInfo;

/**
 * Return a list of supported ROM types
 */
export function chip_types(): string[];

export function extra_chip_types_for_board(board_name: string): string[];

/**
 * Return the supported ROM image file formats, in display order.
 */
export function file_formats(): FileFormatInfo[];

/**
 * Where a build places the firmware and each slot on a board with MCU
 * variant `mcu` and size `board_size`.
 *
 * `slot_sizes` is every slot's size in config order, plugins first. The slots
 * are placed with the build's own code.
 */
export function flash_layout(mcu: string, board_size: string, slot_sizes: Uint32Array | number[]): FlashLayout;

/**
 * The flash operations that program `image`, an image file, onto a board
 * with MCU variant `mcu` and size `board_size`, in the order to run them.
 *
 * Fails with "second_chip_required" where the image uses a second flash chip
 * the board doesn't have, and "too_large" where the image is larger than the
 * board's flash.
 */
export function flash_plan(image: Uint8Array | number[], mcu: string, board_size: string): FlashStepJs[];

/**
 * Add a retrieved file to the builder
 */
export function gen_add_file(builder: WasmGenBuilder, id: number, data: Uint8Array | number[]): void;

/**
 * The firmware image of `base_firmware` plus [`gen_build`]'s metadata and ROM
 * data, checked for the board in `properties`. `properties` is as for
 * [`gen_build`].
 *
 * Fails with the first problem found.
 */
export function gen_assemble(properties: any, base_firmware: Uint8Array | number[], metadata: Uint8Array | number[], roms: Uint8Array | number[]): Promise<Uint8Array>;

/**
 * Build the firmware image from the builder and properties.
 * Properties should be a JS object with shape:
 * {
 *   version: {major: u16, minor: u16, patch: u16, build: u16},
 *   board: string,
 *   serve_alg: string,
 *   boot_logging: bool
 * }
 */
export function gen_build(builder: WasmGenBuilder, properties: any): WasmImages;

/**
 * Check whether ready to build
 */
export function gen_build_validation(builder: WasmGenBuilder, properties: any): void;

/**
 * Create a GenBuilder from a JSON configuration string
 *
 * Version: "0.3.4" or "0.5.1.1" format
 * Family: "STM32F4" and "RP2350"
 */
export function gen_builder_from_json(version: string, family: string, config_json: string): WasmGenBuilder;

/**
 * Retrieve any categories
 */
export function gen_categories(builder: WasmGenBuilder): string[];

/**
 * Retrieve the config description from the builder
 */
export function gen_description(builder: WasmGenBuilder): string;

/**
 * Get the list of file specifications from the builder
 */
export function gen_file_specs(builder: WasmGenBuilder): WasmFileSpec[];

/**
 * Get the list of licenses that must be validated from the builder
 */
export function gen_licenses(builder: WasmGenBuilder): WasmLicense[];

/**
 * Each ROM slot whose layout uses a reserved pin on the board in
 * `properties`, with the first reserved pin it uses. `properties` is as for
 * [`gen_build`].
 *
 * Works before any file is added.
 */
export function gen_slots_using_reserved_pins(builder: WasmGenBuilder, properties: any): WasmReservedPinInUse[];

/**
 * The image select pins the firmware reads on `board` with `reserved`
 * reserved, lowest bit first. Each is a config name, for example "sel_a".
 *
 * `reserved` holds entries as the config's `reserved_pins` does. An entry the
 * board can't reserve fails with onerom-gen's message.
 */
export function image_select_pins(board: string, reserved: string[]): string[];

/**
 * Flash footprint, in bytes, of one image of `chip_type` on `board`.
 *
 * This is the v2 slot size — `2^num_addr_pins * word_bytes` — which is what the
 * ROM Slot Builder's flash-usage tally needs per slot, and the number
 * `docs/COMPATIBILITY.md`'s "Image size" column tabulates. It can far exceed the
 * ROM's own capacity, so it is not the same as `ChipType::size_bytes()`.
 *
 * Computed via `onerom_gen::compat::check_chip_set_on_board` for a single-chip
 * slot, which errors for an unsupported chip/board combination — surfaced here
 * as a clean JS error.
 *
 * `version` is parsed and validated but unused in the maths: the v2 footprint is
 * determined by board + chip alone. It is kept in the signature for API symmetry
 * with the other builder bindings and to leave room for future version-dependent
 * sizing.
 */
export function image_size(board: string, chip_type: string, version: string): number;

/**
 * Initialize logging and panic hook
 */
export function init(): void;

/**
 * Loads a One ROM.
 *
 * `flash`, `read_cb` and `otp_cb` are as for [`parse_firmware`]. `read_cb`
 * also reads each slot's data from either flash chip. Without `otp_cb` the
 * board size is read from runtime info alone.
 */
export function load_device(flash: Uint8Array | number[], read_cb: Function, otp_cb?: Function | null): Promise<WasmLoaded>;

/**
 * Loads an image file. A file longer than the first flash chip contains
 * the second chip's contents after the first chip's.
 */
export function load_file(data: Uint8Array | number[]): Promise<WasmLoaded>;

/**
 * Get MCU variant (probe-rs) chip ID
 */
export function mcu_chip_id(variant_name: string): string;

/**
 * Return the flash base address for a specific MCU family
 */
export function mcu_flash_base(name: string): number;

/**
 * Return detailed information about a specific MCU
 */
export function mcu_info(name: string): McuInfo;

/**
 * Return a list of supported MCUs
 */
export function mcus(): string[];

/**
 * Get a list of MCUs for a specific board
 */
export function mcus_for_mcu_family(family_name: string): ValuePrettyPair[];

/**
 * The v2 (schema) firmware-version floor, as "major.minor.patch".
 *
 * Sourced from `onerom_metadata::MIN_SCHEMA_VERSION` — the same constant
 * `onerom-fw-parser` branches on to tell v2 firmware from the pre-v0.7.0 layout.
 * The site uses it to gate the firmware-version picker (and the flash-usage
 * tally, which is v2-only) to v2 firmware without hardcoding the version.
 */
export function min_schema_version(): string;

/**
 * Parse a firmware image into a [`DeviceSummary`].
 *
 * Accepts a complete `.bin`, the first 64KB of a flash dump, or an entire
 * flash dump. Handles both pre-v0.7.0 (original) and v0.7.0+ (schema) firmware
 * via `Parser::parse_device`, and One ROM Lab via `LabParser`.
 *
 * The plugin/ROM list comes from flash. Whenever the parser follows a runtime
 * pointer (into RAM), `read_cb` is invoked to fetch those bytes on demand —
 * this is what lets the summary report `running` and mark the active ROM. On a
 * stopped device the runtime magic will not match and the runtime is tolerantly
 * dropped, so the list still parses.
 *
 * `read_cb` is a JS `async (addr: number, len: number) => Uint8Array` returning
 * exactly `len` bytes at `addr` (see [`CallbackReader`]).
 *
 * `otp_cb` reads the board's OTP (see [`JsOtp`]). With it the summary has the
 * board's size, from runtime info where One ROM records it and from OTP
 * otherwise, as the CLI reads it. It also has the board type the board is
 * commissioned as. `undefined` leaves both out.
 */
export function parse_firmware(flash: Uint8Array | number[], read_cb: Function, otp_cb?: Function | null): Promise<DeviceSummary>;

/**
 * Parse an image file into a [`DeviceSummary`].
 *
 * A file longer than the first flash chip holds the second chip's contents
 * after the first chip's. A file whose slots don't match its length or the
 * flash chips is `corrupt`, and the last of its `parse_errors` says why.
 * Otherwise the summary is the one [`parse_firmware`] returns for flash alone.
 */
export function parse_image_file(data: Uint8Array | number[]): Promise<DeviceSummary>;

/**
 * Fetch the plugin catalogue and every plugin's releases, returning a handle.
 *
 * `fetch_callback` is a JS async function `(url: string) => Promise<Uint8Array>`
 * used to fetch the manifests. All fetching happens here, up front; the
 * returned [`PluginCatalog`] then answers queries without further fetching.
 */
export function plugin_catalog(fetch_callback: Function): Promise<PluginCatalog>;

/**
 * Resolve a device plugin slot's image source to display information.
 *
 * `slot_index` is the plugin's slot (0 = system, 1 = user); since a device's
 * plugins are reported in slot order, the caller can pass the plugin's index
 * within the plugins list. `source` is the image source the device recorded.
 * `fetch_callback` is a JS async function `(url: string) => Promise<Uint8Array>`,
 * used only for official plugins, to fetch the release manifest for the display
 * name and description.
 *
 * The manifest fetch is best-effort: on any failure the label falls back to the
 * slug, so this never rejects on a network error. Returns JS `null` only when
 * `slot_index` is not a plugin slot.
 */
export function resolve_plugin_label(slot_index: number, source: string, fetch_callback: Function): Promise<any>;

/**
 * Return a list of all aliases for supported chip types
 */
export function supported_chip_type_aliases(): string[];

/**
 * Return a list of supported ROM types that are supported by the latest
 * version of One ROM
 */
export function supported_chip_types(): string[];

/**
 * Whether firmware `version` supports a `board_size` board ("M" or "L").
 * Firmware before 0.8.0 supports only M.
 */
export function supports_board_size(version: string, board_size: string): boolean;

/**
 * Whether firmware `version` supports a boot slot.
 */
export function supports_boot_slot(version: string): boolean;

/**
 * Whether firmware `version` supports reserved pins.
 */
export function supports_reserved_pins(version: string): boolean;

/**
 * Whether firmware `version` supports standby mode.
 */
export function supports_standby(version: string): boolean;

/**
 * WASM Library Version
 */
export function version(): string;

/**
 * Get version information for the various components
 */
export function versions(): VersionInfo;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_plugincatalog_free: (a: number, b: number) => void;
    readonly __wbg_valueprettypair_free: (a: number, b: number) => void;
    readonly __wbg_versioninfo_free: (a: number, b: number) => void;
    readonly __wbg_wasmgenbuilder_free: (a: number, b: number) => void;
    readonly __wbg_wasmimages_free: (a: number, b: number) => void;
    readonly __wbg_wasmloaded_free: (a: number, b: number) => void;
    readonly accept_license: (a: number, b: any) => [number, number];
    readonly board_info: (a: number, b: number) => [number, number, number];
    readonly boards: () => [number, number, number, number];
    readonly boards_for_mcu_family: (a: number, b: number) => [number, number, number, number];
    readonly byte_order: (a: number, b: number) => any;
    readonly chip_type_aliases: () => [number, number];
    readonly chip_type_info: (a: number, b: number) => [number, number, number];
    readonly chip_types: () => [number, number];
    readonly extra_chip_types_for_board: (a: number, b: number) => [number, number];
    readonly file_formats: () => [number, number];
    readonly flash_layout: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly flash_plan: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
    readonly gen_add_file: (a: number, b: number, c: number, d: number) => [number, number];
    readonly gen_assemble: (a: any, b: number, c: number, d: number, e: number, f: number, g: number) => any;
    readonly gen_build: (a: number, b: any) => [number, number, number];
    readonly gen_build_validation: (a: number, b: any) => [number, number];
    readonly gen_builder_from_json: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly gen_categories: (a: number) => [number, number];
    readonly gen_description: (a: number) => [number, number];
    readonly gen_file_specs: (a: number) => [number, number];
    readonly gen_licenses: (a: number) => [number, number];
    readonly gen_slots_using_reserved_pins: (a: number, b: any) => [number, number, number, number];
    readonly image_select_pins: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly image_size: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly init: () => void;
    readonly load_device: (a: number, b: number, c: any, d: number) => any;
    readonly load_file: (a: number, b: number) => any;
    readonly mcu_chip_id: (a: number, b: number) => [number, number, number, number];
    readonly mcu_flash_base: (a: number, b: number) => [number, number, number];
    readonly mcu_info: (a: number, b: number) => [number, number, number];
    readonly mcus: () => [number, number];
    readonly mcus_for_mcu_family: (a: number, b: number) => [number, number, number, number];
    readonly min_schema_version: () => [number, number];
    readonly parse_firmware: (a: number, b: number, c: any, d: number) => any;
    readonly parse_image_file: (a: number, b: number) => any;
    readonly plugin_catalog: (a: any) => any;
    readonly plugincatalog_newest_compatible: (a: number, b: number, c: number, d: number, e: number) => [number, number, number];
    readonly plugincatalog_plugins: (a: number) => [number, number, number];
    readonly resolve_plugin_label: (a: number, b: number, c: number, d: any) => any;
    readonly supported_chip_type_aliases: () => [number, number];
    readonly supported_chip_types: () => [number, number];
    readonly supports_board_size: (a: number, b: number, c: number, d: number) => [number, number, number];
    readonly supports_boot_slot: (a: number, b: number) => [number, number, number];
    readonly supports_reserved_pins: (a: number, b: number) => [number, number, number];
    readonly supports_standby: (a: number, b: number) => [number, number, number];
    readonly valueprettypair_pretty: (a: number) => [number, number];
    readonly valueprettypair_value: (a: number) => [number, number];
    readonly version: () => [number, number];
    readonly versioninfo_metadata_version: (a: number) => [number, number];
    readonly versioninfo_onerom_config: (a: number) => [number, number];
    readonly versioninfo_onerom_gen: (a: number) => [number, number];
    readonly versioninfo_onerom_wasm: (a: number) => [number, number];
    readonly versioninfo_sdrr_fw_parser: (a: number) => [number, number];
    readonly versions: () => number;
    readonly wasmimages_firmware_images: (a: number) => [number, number];
    readonly wasmimages_metadata: (a: number) => [number, number];
    readonly wasmloaded_board: (a: number) => [number, number];
    readonly wasmloaded_board_size: (a: number) => [number, number];
    readonly wasmloaded_config_json: (a: number) => [number, number, number, number];
    readonly wasmloaded_file: (a: number, b: number, c: number) => [number, number];
    readonly wasmloaded_files: (a: number) => [number, number];
    readonly wasmloaded_problems: (a: number) => [number, number];
    readonly wasmloaded_version: (a: number) => [number, number];
    readonly wasm_bindgen_5250fd6ed7aeca90___convert__closures_____invoke___js_sys_13acf5cb523d87e1___Function_fn_wasm_bindgen_5250fd6ed7aeca90___JsValue_____wasm_bindgen_5250fd6ed7aeca90___sys__Undefined___js_sys_13acf5cb523d87e1___Function_fn_wasm_bindgen_5250fd6ed7aeca90___JsValue_____wasm_bindgen_5250fd6ed7aeca90___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_5250fd6ed7aeca90___convert__closures_____invoke___wasm_bindgen_5250fd6ed7aeca90___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_5250fd6ed7aeca90___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_destroy_closure: (a: number, b: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __externref_drop_slice: (a: number, b: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
