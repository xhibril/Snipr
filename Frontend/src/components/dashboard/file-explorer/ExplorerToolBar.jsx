import styles from "./FileExplorer.module.css";
import { FiTrash, FiStar, FiShare2 } from "react-icons/fi";
import { RiFolderAddLine, RiFileAddLine } from "react-icons/ri";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { useState, useEffect } from "react";




import {
  FilePlus2,
  FolderPlus,
  Pin,
  Trash2,
  CircleX,
} from "lucide-react";

export default function ExplorerToolBar({
  creationType,
  setCreationType,
  deleteItem,
  updateItemPinStatus,
  isExpanded, 
  setIsExpanded,

  selectedItem,

  page,
  emptyRecycleBin,
}) {


 const [toggleResizeBtns, setToggleResizeBtns] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setToggleResizeBtns(window.innerWidth < 600);
    };


    const safeGuard = () => {
      if(!isExpanded && window.innerWidth > 600){
      setIsExpanded(true);
      }
  }

    window.addEventListener("resize", handleResize);
    window.addEventListener("resize", safeGuard);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("resize", safeGuard);
    }
  });
  

  return (
    <div className={styles.explorerActions}>
      {isExpanded && (
        <div className = {styles.persistentActions}>
          {page.itemActions.includes("create") && (
            <>
              <FilePlus2
                className={styles.action}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setCreationType((prev) => (prev === "FILE" ? null : "FILE"));
                }}
              />

              <FolderPlus
                className={styles.action}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setCreationType((prev) =>
                    prev === "FOLDER" ? null : "FOLDER",
                  );
                }}
              />
            </>
          )}

          {page.itemActions.includes("delete") && (
            <Trash2 className={styles.action} onClick={deleteItem} />
          )}

          {page.deleteMode === "permanent" && (
            <div onClick={emptyRecycleBin}>
              <CircleX className={styles.action} />
            
            </div>
          )}

          {page.itemActions.includes("pin") && (
            <Pin
              className={styles.action}
              onClick={() =>
                updateItemPinStatus(selectedItem?.data, selectedItem?.type)
              }
            />
          )}

        </div>
      )}


      {toggleResizeBtns && (
        <div className = {styles.conditionalActions}>
          {isExpanded ? (
            <ChevronsLeft
              className={styles.action}

              onClick={() => 
                setIsExpanded(!isExpanded)}
  
            />
          ) : (
            <ChevronsRight
              className={styles.action}
              onClick={() => setIsExpanded(!isExpanded)}
            />
          )}
        </div>
      )}
    </div>
  );
}
