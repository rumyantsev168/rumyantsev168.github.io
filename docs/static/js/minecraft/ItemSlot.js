/* ItemSlot.js */
// Custom Minecraft-styled <item-slot> and <item-slot-grid> elements.
// Author: rumyantsev168 (https://github.com/rumyantsev168)
// Source: https://rumyantsev168.github.io/static/js/minecraft/ItemSlot.js

const itemSlotUseLocalAssets = document.currentScript?.hasAttribute("localassets") ?? false;

/* Minecraft Color Codes Formatter */
// Author: FoxInFlame (https://github.com/FoxInFlame)
// Source: https://github.com/FoxInFlame/MinecraftColorCodes/blob/master/MinecraftColorCodes.min.3.7.js
if (!String.prototype.replaceColorCodes) {
    function obfuscate(e,o){function t(e,o){var t=0,n=o||e.innerHTML,a=n.length;obfuscators.push(window.setInterval(function(){t>=a&&(t=0),n=r(n,t),e.innerHTML=n,t++},0))}function n(e,o){return Math.floor(Math.random()*(o-e+1))+e}function r(e,o){var t=String.fromCharCode(n(64,90));return e.substr(0,o)+t+e.substr(o+1,e.length)}var a,c,f=o.childNodes.length;if(e.indexOf("<br>")>-1){o.innerHTML=e;for(var i=0;f>i;i++)c=o.childNodes[i],3===c.nodeType&&(a=document.createElement("span"),a.innerHTML=c.nodeValue,o.replaceChild(a,c),t(a))}else t(o,e)}function applyCode(e,o){for(var t=o.length,n=document.createElement("span"),r=!1,a=0;t>a;a++)n.style.cssText+=styleMap[o[a]]+";","&k"===o[a]&&(obfuscate(e,n),r=!0);return r||(n.innerHTML=e),n}function parseStyle(e){for(var o,t,n=e.match(/&.{1}/g)||[],r=[],a=[],c=document.createDocumentFragment(),f=n.length,e=e.replace(/\n|\\n/g,"<br>"),i=0;f>i;i++)r.push(e.indexOf(n[i])),e=e.replace(n[i],"\x00\x00");0!==r[0]&&c.appendChild(applyCode(e.substring(0,r[0]),[]));for(var i=0;f>i;i++){if(t=r[i+1]-r[i],2===t){for(;2===t;)a.push(n[i]),i++,t=r[i+1]-r[i];a.push(n[i])}else a.push(n[i]);a.lastIndexOf("&r")>-1&&(a=a.slice(a.lastIndexOf("&r")+1)),o=e.substring(r[i],r[i+1]),c.appendChild(applyCode(o,a))}return c}function clearObfuscators(){for(var e=obfuscators.length;e--;)clearInterval(obfuscators[e]);obfuscators=[]}function cutString(e,o,t){return e.substr(0,o)+e.substr(t+1)}var obfuscators=[],styleMap={"&4":"font-weight:normal;text-decoration:none;color:#be0000","&c":"font-weight:normal;text-decoration:none;color:#fe3f3f","&6":"font-weight:normal;text-decoration:none;color:#d9a334","&e":"font-weight:normal;text-decoration:none;color:#fefe3f","&2":"font-weight:normal;text-decoration:none;color:#00be00","&a":"font-weight:normal;text-decoration:none;color:#3ffe3f","&b":"font-weight:normal;text-decoration:none;color:#3ffefe","&3":"font-weight:normal;text-decoration:none;color:#00bebe","&1":"font-weight:normal;text-decoration:none;color:#0000be","&9":"font-weight:normal;text-decoration:none;color:#3f3ffe","&d":"font-weight:normal;text-decoration:none;color:#fe3ffe","&5":"font-weight:normal;text-decoration:none;color:#be00be","&f":"font-weight:normal;text-decoration:none;color:#ffffff","&7":"font-weight:normal;text-decoration:none;color:#bebebe","&8":"font-weight:normal;text-decoration:none;color:#3f3f3f","&0":"font-weight:normal;text-decoration:none;color:#000000","&l":"font-weight:bold","&n":"text-decoration:underline;text-decoration-skip:spaces","&o":"font-style:italic","&m":"text-decoration:line-through;text-decoration-skip:spaces"};String.prototype.replaceColorCodes=function(){clearObfuscators();var e=parseStyle(String(this));return e};
}

/* Helper functions */
// Moves the tooltip and also prevents overflow
const moveItemTooltip = (e, t) => {
    try {
        const offsetX = 25;
        const offsetY = -37;
        let x = e.clientX + offsetX;
        let y = Math.max(0, e.clientY + offsetY);

        const tooltipRect = t.getBoundingClientRect();
        const tooltipWidth = tooltipRect.width;
        const tooltipHeight = tooltipRect.height;

        const maxX = window.innerWidth - tooltipWidth;
        if (x > maxX) {
            x = maxX;
        }

        const maxY = window.innerHeight - tooltipHeight;
        y = Math.min(Math.max(0, y), maxY);

        t.style.left = `calc(${x}px - 0.1em)`;
        t.style.top = `calc(${y}px + 0.1em)`;
    } catch (err) {}
}

/* Item Slot */
class ItemSlot extends HTMLElement {
    static assetsLoaded = false;
    static assetsLoading = null;
    static get observedAttributes() {
        return ["json", "large", "item", "count", "tooltip", "durability"];
    }

    constructor() {
        super();
        this._rendered = false;
        this._rendering = false;
        this._connected = false;
    }

    connectedCallback() {
        if (this._connected || this._rendering) return;
        this._connected = true;

        if (ItemSlot.assetsLoaded) {
            this.render();
            return;
        }

        ItemSlot.loadAssets()
        .then(() => this.render())
        .catch(err => console.error("Failed to load item-slot assets:", err));
    }

    // Ensures the necessary files are only loaded once
    static loadAssets() {
        if (ItemSlot.assetsLoaded) return Promise.resolve();
        if (ItemSlot.assetsLoading) return ItemSlot.assetsLoading;

        const loadingIndicator = document.createElement("div");
        loadingIndicator.id = "item-slot-loading";
        loadingIndicator.style.position = "fixed";
        loadingIndicator.style.bottom = "0";
        loadingIndicator.style.left = "0";
        loadingIndicator.style.background = "#f2f2f2";
        loadingIndicator.style.border = "1px solid black";
        loadingIndicator.style.borderRadius = "none";
        loadingIndicator.style.fontFamily = "Times New Roman";
        loadingIndicator.style.fontWeight = "normal";
        loadingIndicator.style.fontStyle = "normal";
        loadingIndicator.style.fontSize = "16px";
        loadingIndicator.style.width = "fit-content";
        loadingIndicator.style.height = "fit-content";
        loadingIndicator.innerText = "Loading <item-slot> elements...";
        document.body.appendChild(loadingIndicator);

        ItemSlot.assetsLoading = new Promise((resolve, reject) => {
            const cssHref = itemSlotUseLocalAssets
                ? "static/css/minecraft/item-slot.css" 
                : "https://rumyantsev168.github.io/static/css/minecraft/item-slot.css";

            let stylesheet = document.head.querySelector(`link[href="${cssHref}"]`);
            if (!stylesheet) {
                stylesheet = document.createElement("link");
                stylesheet.rel = "stylesheet";
                stylesheet.href = cssHref;
                document.head.appendChild(stylesheet);
            }

            if (stylesheet.sheet) {
                resolve();
            } else {
                stylesheet.addEventListener("load", resolve, { once: true });
                stylesheet.addEventListener("error", () => reject(new Error("Failed to load item-slot.css")), { once: true });
            }
        }).then(() => {
            ItemSlot.assetsLoaded = true;
        }).finally(() => {
            const loader = document.getElementById("item-slot-loading");
            if (loader) loader.remove();
            ItemSlot.assetsLoading = null;
        });
        return ItemSlot.assetsLoading;
    }

    async render() {
        if (this._rendered || this._rendering) return;
        this._rendering = true;

        const itemSlot = document.createElement("div");
        itemSlot.className = "item-slot";

        let isLarge,
            itemSrc,
            itemCount,
            itemTooltip,
            itemDurability,
            itemStyles,
            itemOnclick;

        const dataUrl = this.getAttribute("json");
        await fetch(dataUrl)
        .then(res => res.json())
        .then(data => {
            isLarge = data.large;
            itemSrc = data.image;
            itemCount = data.count;
            itemTooltip = data.tooltip;
            itemDurability = data.durability;
            itemStyles = data.style;
            itemOnclick = data.onclick;
        }).catch(err => {
            isLarge = this.hasAttribute("large");
            itemSrc = this.getAttribute("item");
            itemCount = this.getAttribute("count");
            itemTooltip = this.getAttribute("tooltip");
            itemDurability = parseInt(this.getAttribute("durability"));
        });
        
        if (isLarge) {
            itemSlot.style.padding = "0.3em";
        }

        if (itemSrc) {
            const itemImg = document.createElement("img");
            itemImg.style.width = "2em";
            itemImg.style.height = "2em";
            itemImg.style.objectFit = "contain";
            itemImg.src = itemSrc;
            itemSlot.appendChild(itemImg);
            this._itemImg = itemImg;
        }

        if (itemCount) {
            const itemCountSpan = document.createElement("span");
            itemCountSpan.appendChild(itemCount.toString().replaceColorCodes());
            if (isLarge) {
                itemCountSpan.style.bottom = "0.2em";
                itemCountSpan.style.right = "0.2em";
            }
            itemSlot.appendChild(itemCountSpan);
            this._itemCount = itemCountSpan;
        }

        if (itemTooltip) {
            const tooltipDiv = document.createElement("div");
            tooltipDiv.className = "item-slot-tooltip";

            const itemTooltipText = itemTooltip.replace("&k", "");
            tooltipDiv.appendChild(itemTooltipText.replaceColorCodes());
            
            itemSlot.appendChild(tooltipDiv);
            this._itemTooltip = tooltipDiv;

            const moveHandler = (event) => { moveItemTooltip(event, tooltipDiv) };
            this._tooltipMoveHandler = moveHandler;
            document.addEventListener("mousemove", this._tooltipMoveHandler);
        }
        
        if (!isNaN(itemDurability)) {
            const progress = itemDurability / 13;

            const durabilityBar = document.createElement("div");
            durabilityBar.className = "item-slot-durability";
            durabilityBar.style.width = `${1.7 * Math.abs(progress)}em`;

            let hueProgress;
            if (progress < 0) {
                durabilityBar.style.transform = "scaleX(-1) translate(100%)";
                hueProgress = 0;
            } else if (progress >= 0 && progress <= 1) {
                hueProgress = progress;
            } else if (progress > 1) {
                hueProgress = 1;
            }
            
            const hue = 120 * hueProgress;
            const saturation = 100;
            const lightness = 40;
            durabilityBar.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

            const durabilityBarBg = document.createElement("div");
            durabilityBarBg.className = "item-slot-durability-bg";

            if (isLarge) {
                durabilityBar.style.bottom = "0.5em";
                durabilityBar.style.left = "0.5em";
                durabilityBar.style.zIndex = "49";
                durabilityBarBg.style.bottom = "0.4em";
                durabilityBarBg.style.left = "0.5em";
            }
            itemSlot.append(durabilityBarBg, durabilityBar);
            this._durabilityBar = durabilityBar;
            this._durabilityBarBg = durabilityBarBg;
        }

        if (itemStyles) {
            this.setAttribute("style", itemStyles);
        }

        if (itemOnclick) {
            this.setAttribute("onclick", itemOnclick);
        }

        const hoverOverlay = document.createElement("div");
        hoverOverlay.className = "item-slot-hover-overlay";
        hoverOverlay.style.cursor = itemOnclick ? "pointer" : "default";
        itemSlot.appendChild(hoverOverlay);

        this.appendChild(itemSlot);
        this._rendered = true;
        this._rendering = false;
        this.dispatchEvent(new Event("item-slot-rendered"));
    }

    disconnectedCallback() {
        if (this._tooltipMoveHandler) {
            document.removeEventListener("mousemove", this._tooltipMoveHandler);
        }
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue || !this._connected) return;
        this.innerHTML = "";
        this.disconnectedCallback();
        this._rendered = false;
        this.render();
    }
}

/* Item Slot Grid */
class ItemSlotGrid extends HTMLElement {
    static get observedAttributes() {
        return ["json", "size", "label", "continue"];
    }

    constructor() {
        super();
        this._rendered = false;
        this._rendering = false;
        this._connected = false;
    }

    connectedCallback() {
        if (this._connected || this._rendering) return;
        this._connected = true;
        if (!this.hasAttribute("json")) return;
        ItemSlot.loadAssets()
        .then(() => this.render())
        .catch(err => console.error("Failed to load item-slot-grid assets:", err));
    }

    async render() {
        if (this._rendered || this._rendering) return;
        this._rendering = true;

        const mainContainer = document.createElement("div");
        mainContainer.className = "item-slot-mcui";
        const grid = document.createElement("div");
        grid.className = "item-slot-grid";
        
        let width,
            height,
            title,
            doContinue,
            rows,
            isError,
            result;
        
        const dataUrl = this.getAttribute("json");
        await fetch(dataUrl)
        .then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status} while loading ${dataUrl}`);
            return res.json();
        })
        .then(data => {
            width = data.width || 3;
            height = data.height || 3;
            title = data.title;
            doContinue = data.continue;
            rows = data.rows;
            isError = data.error;
            result = data.result;
        }).catch(err => {
            console.error("Failed to load item-slot-grid JSON:", err);
            this._rendering = false;
        });

        if (!rows) return;

            if (title) {
                const titleSpan = document.createElement("span");
                titleSpan.innerText = title;
                mainContainer.style.paddingTop = "0";
                mainContainer.appendChild(titleSpan);
            }

            const rowsFrag = document.createDocumentFragment();
            for (let i = 0; i < Math.min(height, rows.length); i++) {
                const row = rows[i];
                const rowContainer = document.createElement("div");
                rowContainer.className = "item-slot-row";
                for (let j = 0; j < Math.min(width, row.length); j++) {
                    const item = row[j];
                    let itemSlotEl;
                    if (item) {
                        const itemDataBlob = new Blob([JSON.stringify(item)], { type: "application/json" });
                        const itemDataUrl = URL.createObjectURL(itemDataBlob);
                        itemSlotEl = document.createElement("item-slot");
                        itemSlotEl.setAttribute("json", itemDataUrl);
                        itemSlotEl.addEventListener("item-slot-rendered", () => URL.revokeObjectURL(itemDataUrl), { once: true });
                    } else {
                        itemSlotEl = document.createElement("div");
                        itemSlotEl.style.width = "2.2em";
                        itemSlotEl.style.height = "2.2em";
                    }
                    rowContainer.appendChild(itemSlotEl);
                }
                if (doContinue) {
                    for (let i = 0; i < width-row.length; i++) {
                        const itemSlotEl = document.createElement("item-slot");
                        rowContainer.appendChild(itemSlotEl);
                    }
                }
                rowsFrag.appendChild(rowContainer);
            }
            grid.appendChild(rowsFrag);

            if (result) {
                const itemDataBlob = new Blob([JSON.stringify(result)], { type: "application/json" });
                const itemDataUrl = URL.createObjectURL(itemDataBlob);
                const itemSlotEl = document.createElement("item-slot");
                itemSlotEl.setAttribute("json", itemDataUrl);
                itemSlotEl.addEventListener("item-slot-rendered", () => URL.revokeObjectURL(itemDataUrl), { once: true });
                const arrow = document.createElement("div");
                arrow.className = isError ? "item-slot-crafting-arrow-no" :
                                            "item-slot-crafting-arrow-yes";
                const craftingDiv = document.createElement("div");
                craftingDiv.className = "item-slot-crafting-ui";
                craftingDiv.append(grid, arrow, itemSlotEl);
                mainContainer.appendChild(craftingDiv);
            } else {
                mainContainer.appendChild(grid);
            }

            this.appendChild(mainContainer);
            this._rendered = true;
            this._rendering = false;
            this.dispatchEvent(new Event("item-slot-grid-rendered"));
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue || !this._connected) return;
        this.innerHTML = "";
        this._rendered = false;
        if (name === "json" && !newValue) return;
        ItemSlot.loadAssets()
        .then(() => this.render())
        .catch(err => console.error("Failed to load item-slot-grid assets:", err));
    }
}

customElements.define("item-slot", ItemSlot);
customElements.define("item-slot-grid", ItemSlotGrid);
console.log("This page uses ItemSlot.js!");
