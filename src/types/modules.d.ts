// Minimal types for untyped dependencies.

declare module 'mapshaper' {
	const mapshaper: {
		applyCommands(commands: string, input?: Record<string, unknown>): Promise<Record<string, string | Uint8Array>>;
		runCommands(commands: string): Promise<void>;
	};
	export default mapshaper;
}
