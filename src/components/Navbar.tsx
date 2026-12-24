import { useState } from "react";
import searchIcon from "../assets/img/search.svg";
import backIcon from "../assets/img/back.svg";
import resetIcon from "../assets/img/reset.svg";
import { useTranslation } from "react-i18next";

interface INavbar {
  searchText: string
  setSearchText: React.Dispatch<React.SetStateAction<string>>
}


const Navbar = ({ searchText, setSearchText }: INavbar) => {

  const [show, setShow] = useState(true);

  const { i18n, t } = useTranslation()

  const changeLang = () => {
    const newLang = i18n.language === 'ru' ? 'en' : 'ru'
    i18n.changeLanguage(newLang)
    localStorage.setItem('lang', newLang)
  }

  const clearText = () => setSearchText('')

  return (
    <header className="header">
      {/* Условная отрисовка */}
      <div className="header__nav">
        {!!show ? (
          <>
            <button className="header__nav-lang" onClick={changeLang}>{i18n.language}</button>

            <h1 className="header__nav-title">{t('Notes')}</h1>

            <button
              className="header__nav-search"
              onClick={() => setShow(!show)}
            >
              <img src={searchIcon} alt="" />
            </button>
          </>
        ) : (
          <>
            <button className="header__nav-back" onClick={() => setShow(!show)}>
              <img src={backIcon} alt="" />
            </button>
            <input
              type="text"
              placeholder="Поиск..."
              className="header__nav-input"
              onChange={(e) => setSearchText(e.target.value)}
              value={searchText}
              autoFocus
            />
            <button className="header__nav-reset" onClick={clearText}>
              <img src={resetIcon} alt="" />
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
