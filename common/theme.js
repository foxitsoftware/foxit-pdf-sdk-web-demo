import { isCNEnv } from './env.js';

export const CN_PRIMARY = '#cd1616';
export const CN_PRIMARY_HOVER = '#a81212';

function resolvePDFViewCtrl() {
    try {
        if (typeof PDFViewCtrl !== 'undefined' && PDFViewCtrl && PDFViewCtrl.shared) {
            return PDFViewCtrl;
        }
    } catch (e) {}
    try {
        if (typeof UIExtension !== 'undefined' && UIExtension && UIExtension.PDFViewCtrl) {
            return UIExtension.PDFViewCtrl;
        }
    } catch (e) {}
    if (typeof window !== 'undefined') {
        if (window.PDFViewCtrl && window.PDFViewCtrl.shared) {
            return window.PDFViewCtrl;
        }
        if (window.UIExtension && window.UIExtension.PDFViewCtrl) {
            return window.UIExtension.PDFViewCtrl;
        }
    }
    return null;
}

export function applyCNThemeClass() {
    if (!isCNEnv || typeof document === 'undefined') {
        return;
    }
    document.body.classList.add('cn-theme');
}

export function applyCNThemeColor() {
    applyCNThemeClass();
    if (!isCNEnv) {
        return;
    }
    var ctrl = resolvePDFViewCtrl();
    if (!ctrl || !ctrl.shared || typeof ctrl.shared.setThemeColor !== 'function') {
        return;
    }
    ctrl.shared.setThemeColor([
        {
            dom: document.body,
            colors: {
                primary: CN_PRIMARY,
            },
        },
    ]);
}

export function getThemePrimary(intlColor) {
    return isCNEnv ? CN_PRIMARY : intlColor;
}

export function pickCNAsset(intlAsset, cnAsset) {
    return isCNEnv ? cnAsset : intlAsset;
}

export function pickCNPdf(pdfPath) {
    if (!isCNEnv || !pdfPath) {
        return pdfPath;
    }
    return String(pdfPath).replace(/\.pdf(\?.*)?$/i, '-cn.pdf$1');
}
