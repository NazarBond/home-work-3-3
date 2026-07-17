import css from "./FriendList.module.css";

export default function FriendListItem({ avatar, name, isOnline }) {
  return (
    <li className={css.item}>
      <span className={isOnline ? css.online : css.offline}></span>

      <img src={avatar} alt={name} width="48" />

      <p>{name}</p>
    </li>
  );
}
