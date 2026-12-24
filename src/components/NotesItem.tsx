import removeIcon from "../assets/img/remove.svg";
import editIcon from "../assets/img/edit.svg";
import { Note } from "@/interfaces";


interface INotesItem {
  note: Note
  delNote: (id: string) => void
  changeNote: (note: Note) => void
}


const NotesItem = ({ note, delNote, changeNote }: INotesItem) => {


  const { title, text, date, id } = note

  return (
    <>
      <div className="notes__list-item">
        <div className="notes__list-item_top">
          <h3 className="notes__list-item_top-title">{title}</h3>
          <p className="notes__list-item_top-date">{date}</p>
        </div>
        <p className="notes__list-item_desc">
          {text}
        </p>
        <div className="notes__list-item_bottom">

          <button className="notes__list-item_bottom-btn purple" onClick={() => changeNote(note)}>
            <img src={editIcon} alt="" />
            <span>РЕДАКТИРОВАТЬ</span>
          </button>

          <button className="notes__list-item_bottom-btn red" onClick={() => delNote(id)}>
            <img src={removeIcon} alt="" />
            <span >Удалить</span>
          </button>
        </div>
      </div>
    </>
  );

};

export default NotesItem;
