import { BrowserWindow, ipcMain } from "electron";
const ElectronStore = require("electron-store");

const codeStoreByProject = new ElectronStore({
    name: "saveCodeByProject",
    defaults: {
        code: {}
    },
    schema: {
        code: {
            type: "object"
        }
    }
});


export const saveCodeByProjectEvents = (win: BrowserWindow): any => {
    // ipcMain.on("saveNote", (event, payload) => {
    //     try {
    //         noteStore.set(`notes.${payload.key}`, payload);
    //         win.webContents.send("getNotes", noteStore.get("notes"));
    //     } catch (e) {
    //         if (e instanceof Error) console.log(e.message);
    //     }
    // });

    ipcMain.on("saveCodeByProject", (event, payload) => {
        
        try {
           
            if (payload.code) codeStoreByProject.set(payload.code);
            win.webContents.send("fetchCode", codeStoreByProject.get("code"));
        } catch (e) {
            if (e instanceof Error) console.log(e.message);
        }
    });

    // ipcMain.on("deleteNote", (event, payload) => {
    //     try {
    //         noteStore.delete(`notes.${payload.key}`);
    //         win.webContents.send("getNotes", noteStore.get("notes"));
    //     } catch (e) {
    //         if (e instanceof Error) console.log(e.message);
    //     }
    // });

    // ipcMain.on("getCode", () => {
    //     try {
    //         win.webContents.send("getCode", codeStore.get("code"));
    //     } catch (e) {
    //         if (e instanceof Error) console.log(e.message);
    //     }
    // });
};

