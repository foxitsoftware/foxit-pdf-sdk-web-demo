import React from 'react';
import './SetCommentPermission.less'
import { useTranslation } from "react-i18next";
import { Menu, Dropdown } from 'antd';
import bottomArrow from 'assets/icon/bottom-arrow.svg';
import checkIcon from 'assets/icon/check-icon.svg';
import checkIconCN from 'assets/icon/check-icon-cn.svg';
// @ts-ignore
import { pickCNAsset } from '../../../../common/theme';

export default  (props) => {
  const { t } = useTranslation('translation', {keyPrefix: 'Collaboration'});
  const menu = (
    <Menu
      onClick={({ key }) => props.setCommentPermission(key)}
      items={[
        {
          key: 'Comment',
          label: (
            <div className={props.isParticipantsUse?"annot-drop-title drop-item annot-participants-drop-title":"annot-drop-title drop-item"}>
              {t("Can Comment")}
              {
                props.isComment === "Comment" && <img className={props.isParticipantsUse?"annot-arrow-icon annot-participants-check-icon":"annot-arrow-icon"} src={pickCNAsset(checkIcon, checkIconCN)} />
              }

            </div>
          ),
        },
        {
          key: 'View',
          label: (
            <div className={props.isParticipantsUse?"annot-drop-title drop-item annot-participants-drop-title":"annot-drop-title drop-item"}>
              {t("Can View")}
              {
                props.isComment === "View" && <img className={props.isParticipantsUse?"annot-arrow-icon annot-participants-check-icon":"annot-arrow-icon"} src={pickCNAsset(checkIcon, checkIconCN)} />
              }
            </div>
          ),
        }
      ]}
    />
  );
  return (

    <Dropdown overlay={menu} placement="bottom" trigger={['click']} disabled={props.dropDisabled===true}>
      <div className="annot-drop-wrap" style={{ opacity: props.dropDisabled===true ? "0.6" : "1" }}>
        <div className={props.isParticipantsUse?"annot-drop-title annot-participants-drop-title":"annot-drop-title"}>
          {props.isComment === 'Comment' ? t("Can Comment") : t("Can View")}
          <img className={props.isParticipantsUse?"annot-arrow-icon annot-participants-arrow-icon":"annot-arrow-icon"} src={bottomArrow} />
        </div>
      </div>
    </Dropdown>
  );
}
