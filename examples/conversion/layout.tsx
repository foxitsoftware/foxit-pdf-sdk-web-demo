//@ts-nocheck
import React from "react";
import { Layout } from "antd";
import { supportVersion } from './config'
import foxitLogo from 'assets/icon/foxit-logo.svg';
import foxitLogoCN from 'assets/icon/foxit-logo-cn.svg';
import { useTranslation } from "react-i18next";
// @ts-ignore
import { pickCNAsset } from '../../common/theme';

const { Header, Content } = Layout;

export default (props)=> {
  const { t } = useTranslation('translation', { keyPrefix: 'Conversion' });

  return (
    <>
      <Layout style={{ background: "#ffffff" }}>
        <Header className="tools-main-layout-header">
          <div className="header-logo-container">
            <img className="logo-img" src={pickCNAsset(foxitLogo, foxitLogoCN)} alt=""></img>
          </div>
          <span>{t("PDF Conversion")}</span>
          <span className="header-version">{supportVersion}</span>
        </Header>
        <Content
          className="tools-main-layout-content"
        >
          {props.children}
        </Content>
      </Layout>
    </>
  );
}
