import * as React from 'react';
import ReactDOM from 'react-dom';
import '../../src/i18n/config'
import { applyCNThemeClass } from '../../common/theme';
import App from './App';

applyCNThemeClass();

const elm = document.createElement("div");
elm.id = "root";
elm.classList.add("fv__catalog-pdfui-wrapper");
elm.setAttribute('id', 'pdf-ui');
document.body.appendChild(elm);

ReactDOM.render(
  React.createElement(App, null),
  elm
);
