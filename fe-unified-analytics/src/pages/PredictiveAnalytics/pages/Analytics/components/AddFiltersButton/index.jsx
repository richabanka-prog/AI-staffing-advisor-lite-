import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Filter, Search } from "lucide-react";

import {
  Wrapper,
  Trigger,
  Popover,
  SectionHeader,
  SectionDivider,
  Item,
  SearchRow,
  SearchInput,
  BackRow,
  EmptyMsg,
} from "./styles";

const AddFiltersButton = ({ sections, onSelect }) => {
  const [isOpen, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null); // current drill-in item
  const [search, setSearch] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        setActiveItem(null);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  const filteredSubmenu = useMemo(() => {
    if (!activeItem?.submenu) return [];
    const term = search.trim().toLowerCase();
    if (!term) return activeItem.submenu;
    return activeItem.submenu.filter((s) => s.toLowerCase().includes(term));
  }, [activeItem, search]);

  const handleItemClick = (sectionId, item) => {
    if (item.submenu) {
      setActiveItem({ ...item, sectionId });
      setSearch("");
      return;
    }
    onSelect?.({ sectionId, itemId: item.id, label: item.label });
    console.log("[AddFiltersButton] filter clicked", { sectionId, itemId: item.id });
    setOpen(false);
  };

  const handleLeafClick = (value) => {
    onSelect?.({
      sectionId: activeItem.sectionId,
      itemId: activeItem.id,
      label: activeItem.label,
      value,
    });
    console.log("[AddFiltersButton] leaf selected", {
      sectionId: activeItem.sectionId,
      itemId: activeItem.id,
      value,
    });
    setOpen(false);
    setActiveItem(null);
    setSearch("");
  };

  if (!sections?.length) return null;

  return (
    <Wrapper ref={wrapperRef}>
      <Trigger type="button" onClick={() => setOpen((o) => !o)}>
        <Filter size={14} strokeWidth={2} />
        Add filters
      </Trigger>
      {isOpen && (
        <Popover>
          {activeItem ? (
            <>
              <BackRow
                type="button"
                onClick={() => {
                  setActiveItem(null);
                  setSearch("");
                }}
              >
                <ChevronLeft size={14} />
                {activeItem.label}
              </BackRow>
              {activeItem.hasSearch && (
                <SearchRow>
                  <Search size={12} color="#94A3B8" />
                  <SearchInput
                    autoFocus
                    placeholder={`Search ${activeItem.label.toLowerCase()}`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </SearchRow>
              )}
              {filteredSubmenu.length ? (
                filteredSubmenu.map((value) => (
                  <Item key={value} type="button" onClick={() => handleLeafClick(value)}>
                    <span>{value}</span>
                  </Item>
                ))
              ) : (
                <EmptyMsg>No options</EmptyMsg>
              )}
            </>
          ) : (
            sections.map((section, sIdx) => (
              <div key={section.id}>
                {sIdx > 0 && <SectionDivider />}
                <SectionHeader>{section.label}</SectionHeader>
                {section.items.map((item) => (
                  <Item
                    key={item.id}
                    type="button"
                    onClick={() => handleItemClick(section.id, item)}
                  >
                    <span>{item.label}</span>
                    {item.submenu && <ChevronRight size={14} color="#94A3B8" />}
                  </Item>
                ))}
              </div>
            ))
          )}
        </Popover>
      )}
    </Wrapper>
  );
};

export default AddFiltersButton;
