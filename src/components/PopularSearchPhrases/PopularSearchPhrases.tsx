import spriteUrl from "../../assets/sprite.svg";

interface Props {
  onSelect: (phrase: string) => void;
}

const PopularSearchPhrases = ({ onSelect }: Props) => {
  const popularQueries = [
    "футболка",
    "женская кофта",
    "сертификат",
    "куртка",
    "детская футболка",
    "подарочный сертификат",
    "штаны спортивные",
    "сертификат на 1000 рублей",
    "шапка",
    "брелок",
  ];

  return (
    <ul className="search__list">
      <p className="search__often">Часто ищут</p>
      {popularQueries.map((phrase, index) => (
        <li
          key={index}
          className="search__item"
          onClick={() => onSelect(phrase)}
        >
          <svg className="search__small" width="10" height="10">
            <use href={`${spriteUrl}#search`} />
          </svg>
          <p className="search__line">{phrase}</p>
        </li>
      ))}
    </ul>
  );
};

export default PopularSearchPhrases;
