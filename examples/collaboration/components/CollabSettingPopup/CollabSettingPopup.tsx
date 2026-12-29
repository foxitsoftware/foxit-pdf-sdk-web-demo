import React, { PureComponent } from 'react';
import { useTranslation } from "react-i18next";
import './CollabSettingPopup.less'
import { Modal } from 'antd';
import DropByIsPublicPermission from '../DropByIsPublicPermission/DropByIsPublicPermission';
import Participants from '../Participants/Participants';
import copyLink from 'assets/icon/copy-link.svg';
import InviteIcon from 'assets/icon/invite-icon.svg';
import InviteIconCN from 'assets/icon/invite-icon-cn.svg';
// @ts-ignore
import { pickCNAsset } from '../../../../common/theme';
import DropByAnnotPermission from '../DropByAnnotPermission/DropByAnnotPermission';
interface IProps {
  visible: boolean
  closeCollabSettingPopup: Function
  inviteMemberPopup: Function
  copyLink: Function

  editAnnotPermissionByUser:Function
  stopShare: Function
}
interface IState {
}
class CollabSettingPopup extends PureComponent<IProps, IState> {
  constructor(props: IProps) {
    super(props);
    this.state = {

    }
  }
  setUserPermission(key:string,item:any){
    this.props.editAnnotPermissionByUser(key,item)
  }
  render() {
    const { t } = useTranslation('translation', {keyPrefix: 'Collaboration'});
    const { visible } = this.props;
    return (
      <Modal title={t("Share files")} visible={visible} footer={null} closable={true} width={500} centered onCancel={() => this.props.closeCollabSettingPopup()}>
        <div className="collab-set-wrap">
          <div className="drop-wrap">
            <div className="permission-wrap">
              <DropByIsPublicPermission/>
            </div>
            <div className="annot-permission-wrap">
              <DropByAnnotPermission/>
            </div>
          </div>
          <div className="participants-box">
            <Participants
              isShowPermissionDrop={true}
              setUserPermission={this.setUserPermission.bind(this)}
            />
            <div className="invite" onClick={() => this.props.inviteMemberPopup()}>
            <img src={pickCNAsset(InviteIcon, InviteIconCN)} />{t("Invite")}</div>
          </div>
          <div className="footor-wrap">
            <div className="stop-collab" onClick={() => this.props.stopShare()}>{t("Stop share")}</div>
            <div className="copy-link" onClick={() => this.props.copyLink()}>{t("Copy link")}<img src={copyLink} /></div>
          </div>
        </div>
      </Modal>
    );
  }
}
export default CollabSettingPopup;
