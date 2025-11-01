import "../../styles/style.css";
import spriteUrl from "../../assets/sprite.svg";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Search from "../Search/Search";

function CustomLayout() {
  const [searchActive, setSearchActive] = useState(false);
  const [searchProcess, setSearchProcess] = useState(false);
  const [resetSearch, setResetSearch] = useState(0);

  const handleBackClick = () => {
    setSearchActive(false);
    setSearchProcess(false);
    setResetSearch(prev => prev + 1);
  };

  return (
    <>
      <div className={`layout ${searchActive || searchProcess ? "layout--search" : ""}`}>
        <div className="header">
          <div className="header__wrapper">
            {searchActive || searchProcess ? (
              <button
                className="header__close-btn"
                type="button"
                onClick={handleBackClick}
              >
                <svg className="header__icon" width="4" height="8">
                  <use href={`${spriteUrl}#arrow-left`}></use>
                </svg>
                <span className="header__close-text">Назад</span>
              </button>
            ) : (
              <button className="header__close-btn" type="button">
                <svg className="header__icon" width="7" height="7">
                  <use href={`${spriteUrl}#close`}></use>
                </svg>
                <span className="header__close-text">Закрыть</span>
              </button>
            )}
            <a className="header__tg-link" href="#">
              <svg className="header__tg-icon" width="24" height="24">
                <use href={`${spriteUrl}#tg`}></use>
              </svg>
              <span className="header__tg-text">наш tg-канал</span>
            </a>
            <button className="header__more-btn" type="button">
              <svg className="header__icon" width="12" height="6">
                <use href={`${spriteUrl}#arrow`}></use>
              </svg>
              <svg className="header__icon" width="13" height="8">
                <use href={`${spriteUrl}#more`}></use>
              </svg>
            </button>
          </div>
          <Search
            onActiveChange={setSearchActive}
            onActiveProcess={setSearchProcess}
            resetSearch={resetSearch}
          />
        </div>
        <div className="main">
          <Outlet />
        </div>
        <div className="footer">
          <div className="footer__wrapper">
            <p className="footer__text">Разработано на платформе Noxer</p>
            <a className="footer__link" href="#">
              <svg className="footer__tg" width="11" height="10">
                <use href={`${spriteUrl}#tg-small`}></use>
              </svg>
              noxerai_bot
            </a>
          </div>
          <div className="footer__nav">
            <svg
              className="footer__icon footer__icon--active"
              width="21"
              height="21"
            >
              <use href={`${spriteUrl}#home`}></use>
            </svg>
            <svg className="footer__icon" width="21" height="21">
              <use href={`${spriteUrl}#catalog`}></use>
            </svg>
            <svg className="footer__icon" width="21" height="21">
              <use href={`${spriteUrl}#heart`}></use>
            </svg>
            <svg className="footer__icon" width="21" height="21">
              <use href={`${spriteUrl}#cart`}></use>
            </svg>
            <svg className="footer__icon" width="21" height="21">
              <use href={`${spriteUrl}#account`}></use>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomLayout;
