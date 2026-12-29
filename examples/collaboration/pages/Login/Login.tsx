import React, { Component, Fragment } from 'react';
import './Login.css'
import { Button, Tooltip } from 'antd';
import { useTranslation } from "react-i18next";
import { randomMockName, storageSetItem } from '../../utils';
import bgL from 'assets/icon/bgL.svg';
import bgLCN from 'assets/icon/bgL-cn.svg';
import bgS from 'assets/icon/bgS.svg';
import bgSCN from 'assets/icon/bgS-cn.svg';
import logo from 'assets/icon/foxit-logo-small.svg';
import logoCN from 'assets/icon/foxit-logo-small-cn.svg';
// @ts-ignore
import { getThemePrimary, pickCNAsset } from '../../../../common/theme';


class Login extends Component<any, any> {
  constructor(props: any) {
    super(props);
  }
  login() {
    window.location.search = ""
  }
  
  render() {
    const { t } = useTranslation('translation', {keyPrefix: 'Collaboration'});
    return (
      <Fragment>
        <div className="login-wrap">
          <img src={pickCNAsset(bgL, bgLCN)} className="bgL" />
          <img src={pickCNAsset(bgS, bgSCN)} className="bgS" />
          <div>
            <div className="title">{t("Foxit Web Collaboration Demo")}</div>
            {/* <div className="des">An  demo showing off the</div>
            <div className="des">WebViewer Collaboration modules</div> */}
             <Button type="primary" shape="round" className="btn" style={{ backgroundColor: getThemePrimary("#923094"), border: 0 }} onClick={() => this.login()}>{t("Go to Demo")}</Button>
          </div>
          <div className="login-footer">
            {t("©️Copyright belongs to foxit")}
            <Tooltip placement="topRight" title={'v1.0.0'}>
              <img src={pickCNAsset(logo, logoCN)} className="login-logo" />
            </Tooltip>
          </div>
        </div>
      </Fragment>
    );
  }
}
export default Login;
