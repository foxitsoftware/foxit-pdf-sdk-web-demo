import React from 'react';
import './StartPage.less'
import { Button, Tooltip } from 'antd';
import { useTranslation } from "react-i18next";
import bgL from 'assets/icon/background-l.svg';
import bgLCN from 'assets/icon/background-l-cn.svg';
import bgS from 'assets/icon/background-s.svg';
import bgSCN from 'assets/icon/background-s-cn.svg';
import logo from 'assets/icon/foxit-logo-small.svg';
import logoCN from 'assets/icon/foxit-logo-small-cn.svg';
import { storageRemoveItem } from '../../utils/utils';
// @ts-ignore
import { getThemePrimary, pickCNAsset } from '../../../../common/theme';

export default() => {
  const login = () => {
    storageRemoveItem(localStorage, 'creatorName');
    storageRemoveItem(localStorage, 'localFile');
    let href = `${window.location.origin}?participant=false`
    window.location.href = href;
    // let screenSyncId = storageGetItem(localStorage, 'screenSyncId');
    // if (screenSyncId) {
    //   storageRemoveItem(localStorage, 'screenSyncId');
    // }
    // //The creator account is currently randomly generated for logging in
    // let creatorName = randomMockName('Creator')
    // if (creatorName) {
    //   storageSetItem(localStorage, 'creatorName', creatorName);
    //   let pathname = history.location.pathname;
    //   history.push(pathname + 'collabCreator');
    // } else {
    //   throw new Error('Login failed')
    // }
  }
  const { t } = useTranslation('translation', {keyPrefix: 'Collaboration'});

  return (
    <>
      <div className="start-box">
        <img src={pickCNAsset(bgL, bgLCN)} className="start-bg-l" />
        <img src={pickCNAsset(bgS, bgSCN)} className="start-bg-s" />
        <div>
          <div className="start-title">{t("Foxit Web Collaboration Demo")}</div>
          <Button type="primary" shape="round" className="go-to-btn" style={{ backgroundColor: getThemePrimary("#923094"), border: 0 }} onClick={login}>{t("Go to Demo")}</Button>
        </div>
        <div className="start-footer">
        {t("©️Copyright belongs to foxit")}
          <Tooltip placement="topRight" title={null}>
            <img src={pickCNAsset(logo, logoCN)} className="start-logo" />
          </Tooltip>
        </div>
      </div>
    </>
  );
};
