import Filters from "./Filters.tsx";
import MyLibraryBooks from "./MyLibraryBooks.tsx";

export default function MyLibrary() {
  return (
    <div className="flex flex-col gap-10 tablet:gap-15 desktop:flex-row">
      <Filters />
      <MyLibraryBooks />
    </div>
  );
}
