export interface IButton {
	title: string;
	style?: 'light' | 'primary' | 'danger' | 'success' | 'info' | 'warning' | 'dark' | 'link' | 'secondary';
	onclick?: () => void;
	enabled?: () => boolean;
}

export interface IDialog {
	show(title: string, message: string, buttons: IButton[], bodyStyle?: string): void;
	hide(): void;
	onHide(callback: (() => void) | null): void;
}

type DialogLayer = {
	title: string;
	message: string;
	buttons: IButton[];
	bodyStyle?: string;
};

export class PopupManager {
	private layers: DialogLayer[] = [];
	private currentLayer: DialogLayer | null = null;
	private native: IDialog | null = null;

	show(title: string, message: string, buttons: IButton[] = [{ title: '确定' }], bodyStyle = ''): () => void {
		if (!this.native) {
			throw new Error('Native dialog is not bound. Call bindNativeDisplay() first.');
		}

		const layer: DialogLayer = { title, message, buttons, bodyStyle };
		this.layers.push(layer);
		this.currentLayer = layer;

		this.native.show(title, message, buttons, bodyStyle);
		this.native.onHide(() => this.onLayerHide());

		return () => {
			if (this.currentLayer === layer) {
				this.native?.hide();
			} else {
				const idx = this.layers.indexOf(layer);
				if (idx >= 0) {
					this.layers.splice(idx, 1);
				}
			}
		};
	}

	bindNativeDisplay(dialog: IDialog) {
		this.native = dialog;
	}

	private onLayerHide() {
		if (!this.native) return;

		this.layers.pop();
		if (this.layers.length > 0) {
			const top = this.layers[this.layers.length - 1];
			this.currentLayer = top;

			setTimeout(() => {
				this.native?.show(top.title, top.message, top.buttons, top.bodyStyle);
			}, 600);
		} else {
			this.currentLayer = null;
			this.native.onHide(null);
			this.native.hide();
		}
	}
}
