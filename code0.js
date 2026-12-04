gdjs.IntroCode = {};
gdjs.IntroCode.localVariables = [];
gdjs.IntroCode.idToCallbackMap = new Map();
gdjs.IntroCode.GDBackgroundObjects1= [];
gdjs.IntroCode.GDBackgroundObjects2= [];
gdjs.IntroCode.GDBackgroundObjects3= [];
gdjs.IntroCode.GDBackgroundObjects4= [];
gdjs.IntroCode.GDBackgroundObjects5= [];
gdjs.IntroCode.GDTitleObjects1= [];
gdjs.IntroCode.GDTitleObjects2= [];
gdjs.IntroCode.GDTitleObjects3= [];
gdjs.IntroCode.GDTitleObjects4= [];
gdjs.IntroCode.GDTitleObjects5= [];
gdjs.IntroCode.GDButtonAudioObjects1= [];
gdjs.IntroCode.GDButtonAudioObjects2= [];
gdjs.IntroCode.GDButtonAudioObjects3= [];
gdjs.IntroCode.GDButtonAudioObjects4= [];
gdjs.IntroCode.GDButtonAudioObjects5= [];
gdjs.IntroCode.GDBackTitleObjects1= [];
gdjs.IntroCode.GDBackTitleObjects2= [];
gdjs.IntroCode.GDBackTitleObjects3= [];
gdjs.IntroCode.GDBackTitleObjects4= [];
gdjs.IntroCode.GDBackTitleObjects5= [];
gdjs.IntroCode.GDTreesBackObjects1= [];
gdjs.IntroCode.GDTreesBackObjects2= [];
gdjs.IntroCode.GDTreesBackObjects3= [];
gdjs.IntroCode.GDTreesBackObjects4= [];
gdjs.IntroCode.GDTreesBackObjects5= [];
gdjs.IntroCode.GDTreesFrontObjects1= [];
gdjs.IntroCode.GDTreesFrontObjects2= [];
gdjs.IntroCode.GDTreesFrontObjects3= [];
gdjs.IntroCode.GDTreesFrontObjects4= [];
gdjs.IntroCode.GDTreesFrontObjects5= [];
gdjs.IntroCode.GDMalletObjects1= [];
gdjs.IntroCode.GDMalletObjects2= [];
gdjs.IntroCode.GDMalletObjects3= [];
gdjs.IntroCode.GDMalletObjects4= [];
gdjs.IntroCode.GDMalletObjects5= [];
gdjs.IntroCode.GDEffectObjects1= [];
gdjs.IntroCode.GDEffectObjects2= [];
gdjs.IntroCode.GDEffectObjects3= [];
gdjs.IntroCode.GDEffectObjects4= [];
gdjs.IntroCode.GDEffectObjects5= [];
gdjs.IntroCode.GDSnowObjects1= [];
gdjs.IntroCode.GDSnowObjects2= [];
gdjs.IntroCode.GDSnowObjects3= [];
gdjs.IntroCode.GDSnowObjects4= [];
gdjs.IntroCode.GDSnowObjects5= [];
gdjs.IntroCode.GDNewGameObjects1= [];
gdjs.IntroCode.GDNewGameObjects2= [];
gdjs.IntroCode.GDNewGameObjects3= [];
gdjs.IntroCode.GDNewGameObjects4= [];
gdjs.IntroCode.GDNewGameObjects5= [];
gdjs.IntroCode.GDPauseObjects1= [];
gdjs.IntroCode.GDPauseObjects2= [];
gdjs.IntroCode.GDPauseObjects3= [];
gdjs.IntroCode.GDPauseObjects4= [];
gdjs.IntroCode.GDPauseObjects5= [];
gdjs.IntroCode.GDOverlayObjects1= [];
gdjs.IntroCode.GDOverlayObjects2= [];
gdjs.IntroCode.GDOverlayObjects3= [];
gdjs.IntroCode.GDOverlayObjects4= [];
gdjs.IntroCode.GDOverlayObjects5= [];
gdjs.IntroCode.GDTitle2Objects1= [];
gdjs.IntroCode.GDTitle2Objects2= [];
gdjs.IntroCode.GDTitle2Objects3= [];
gdjs.IntroCode.GDTitle2Objects4= [];
gdjs.IntroCode.GDTitle2Objects5= [];
gdjs.IntroCode.GDRockObjects1= [];
gdjs.IntroCode.GDRockObjects2= [];
gdjs.IntroCode.GDRockObjects3= [];
gdjs.IntroCode.GDRockObjects4= [];
gdjs.IntroCode.GDRockObjects5= [];
gdjs.IntroCode.GDHighscoresObjects1= [];
gdjs.IntroCode.GDHighscoresObjects2= [];
gdjs.IntroCode.GDHighscoresObjects3= [];
gdjs.IntroCode.GDHighscoresObjects4= [];
gdjs.IntroCode.GDHighscoresObjects5= [];
gdjs.IntroCode.GDMountainObjects1= [];
gdjs.IntroCode.GDMountainObjects2= [];
gdjs.IntroCode.GDMountainObjects3= [];
gdjs.IntroCode.GDMountainObjects4= [];
gdjs.IntroCode.GDMountainObjects5= [];
gdjs.IntroCode.GDLogoObjects1= [];
gdjs.IntroCode.GDLogoObjects2= [];
gdjs.IntroCode.GDLogoObjects3= [];
gdjs.IntroCode.GDLogoObjects4= [];
gdjs.IntroCode.GDLogoObjects5= [];


gdjs.IntroCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "x");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "z");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Intro", false);
}
}

}


};gdjs.IntroCode.asyncCallback12206500 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Highscores"), gdjs.IntroCode.GDHighscoresObjects3);
gdjs.copyArray(runtimeScene.getObjects("NewGame"), gdjs.IntroCode.GDNewGameObjects3);
{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects3[i].getBehavior("Tween").addObjectPositionXTween2("intro_ani_title", 960, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects3[i].getBehavior("Tween").addObjectPositionXTween2("intro_ani_title", 960, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(12206500, gdjs.IntroCode.asyncCallback12206500);
gdjs.IntroCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.IntroCode.asyncCallback12206500(runtimeScene, asyncObjectsList)), 12206500, asyncObjectsList);
}
}

}


};gdjs.IntroCode.asyncCallback11506100 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
{runtimeScene.getGame().getVariables().getFromIndex(4).setBoolean(true);
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(11506100, gdjs.IntroCode.asyncCallback11506100);
gdjs.IntroCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.IntroCode.asyncCallback11506100(runtimeScene, asyncObjectsList)), 11506100, asyncObjectsList);
}
}

}


};gdjs.IntroCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackTitle"), gdjs.IntroCode.GDBackTitleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.IntroCode.GDMalletObjects2);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.IntroCode.GDTitleObjects2);
{gdjs.evtTools.window.setWindowSize(runtimeScene, 1280, 720, false);
}
{gdjs.evtTools.window.centerWindow(runtimeScene);
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
{for(var i = 0, len = gdjs.IntroCode.GDBackTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDBackTitleObjects2[i].getBehavior("Physics2").setGravity(0, 20);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].setAngle(-20);
}
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", 1);
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", 1);
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", 1);
}
{for(var i = 0, len = gdjs.IntroCode.GDBackTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDBackTitleObjects2[i].getBehavior("Tween").addObjectPositionYTween2("intro_ani_title", 540, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").addObjectPositionYTween2("intro_ani_title", 270, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}

{ //Subevents
gdjs.IntroCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(4).getAsBoolean();
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "music2.mp3", 1, true, 35, 1);
}

{ //Subevents
gdjs.IntroCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.IntroCode.asyncCallback11685412 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Mallet"), gdjs.IntroCode.GDMalletObjects3);

{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects3[i].setAngle(-20);
}
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(11685412, gdjs.IntroCode.asyncCallback11685412);
gdjs.IntroCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
for (const obj of gdjs.IntroCode.GDMalletObjects2) asyncObjectsList.addObject("Mallet", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.IntroCode.asyncCallback11685412(runtimeScene, asyncObjectsList)), 11685412, asyncObjectsList);
}
}

}


};gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDEffectObjects2Objects = Hashtable.newFrom({"Effect": gdjs.IntroCode.GDEffectObjects2});
gdjs.IntroCode.asyncCallback9695756 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Title"), gdjs.IntroCode.GDTitleObjects4);

{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects4.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects4[i].returnVariable(gdjs.IntroCode.GDTitleObjects4[i].getVariables().getFromIndex(0)).setNumber(0.4);
}
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(9695756, gdjs.IntroCode.asyncCallback9695756);
gdjs.IntroCode.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
for (const obj of gdjs.IntroCode.GDTitleObjects3) asyncObjectsList.addObject("Title", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.8), (runtimeScene) => (gdjs.IntroCode.asyncCallback9695756(runtimeScene, asyncObjectsList)), 9695756, asyncObjectsList);
}
}

}


};gdjs.IntroCode.eventsList6 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(gdjs.IntroCode.GDEffectObjects2, gdjs.IntroCode.GDEffectObjects3);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDEffectObjects3.length;i<l;++i) {
    if ( gdjs.IntroCode.GDEffectObjects3[i].getBehavior("Scale").getScale() > 1.1 ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDEffectObjects3[k] = gdjs.IntroCode.GDEffectObjects3[i];
        ++k;
    }
}
gdjs.IntroCode.GDEffectObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.IntroCode.GDTitleObjects3);
{gdjs.evtTools.sound.playSound(runtimeScene, "mallet.wav", false, 40, 0.4);
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Objects", null);
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Snow", null);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 3, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultTranslationAmplitude.func(runtimeScene, 9, 9, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 1, 1, 2, null);
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects3[i].returnVariable(gdjs.IntroCode.GDTitleObjects3[i].getVariables().getFromIndex(0)).setNumber(0.1);
}
}

{ //Subevents
gdjs.IntroCode.eventsList5(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{gdjs.evtTools.sound.playSound(runtimeScene, "mallet.wav", false, 20, gdjs.randomFloatInRange(0.8, 1));
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Objects", null);
}
{gdjs.evtsExt__CameraShake__SetLayerShakable.func(runtimeScene, true, "Snow", null);
}
{gdjs.evtsExt__CameraShake__SetDefaultRotationAmplitude.func(runtimeScene, 0, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultTranslationAmplitude.func(runtimeScene, 6, 6, null);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.5, 1, 2, null);
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.IntroCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.IntroCode.GDEffectObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDEffectObjects2Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), "Overlay");
}
{for(var i = 0, len = gdjs.IntroCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDEffectObjects2[i].getBehavior("Scale").setScale(gdjs.randomInRange(1, 1.2));
}
}
{for(var i = 0, len = gdjs.IntroCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDEffectObjects2[i].setAngle(gdjs.randomInRange(0, 360));
}
}

{ //Subevents
gdjs.IntroCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.IntroCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Effect"), gdjs.IntroCode.GDEffectObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.IntroCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.IntroCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDEffectObjects2[i].setZOrder(90);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].setZOrder(100);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.IntroCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].getBehavior("Animation").setAnimationName("b");
}
}
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].setAngle(0);
}
}

{ //Subevents
gdjs.IntroCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.IntroCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].getBehavior("Animation").setAnimationName("a");
}
}
{for(var i = 0, len = gdjs.IntroCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDMalletObjects2[i].setAngle(-20);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.IntroCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Effect"), gdjs.IntroCode.GDEffectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDEffectObjects1.length;i<l;++i) {
    if ( gdjs.IntroCode.GDEffectObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDEffectObjects1[k] = gdjs.IntroCode.GDEffectObjects1[i];
        ++k;
    }
}
gdjs.IntroCode.GDEffectObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.IntroCode.GDEffectObjects1 */
{for(var i = 0, len = gdjs.IntroCode.GDEffectObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDEffectObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.IntroCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.IntroCode.GDTitleObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDTitleObjects2.length;i<l;++i) {
    if ( !(gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").isPlaying("looped_big")) ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDTitleObjects2[k] = gdjs.IntroCode.GDTitleObjects2[i];
        ++k;
    }
}
gdjs.IntroCode.GDTitleObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(8611052);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.IntroCode.GDTitleObjects2 */
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").addObjectScaleTween3("looped_small", (gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Scale").getScale()) - 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.IntroCode.GDTitleObjects2[i].getVariables().getFromIndex(0).getAsNumber(), false, false);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").addObjectAngleTween2("looped_angle1", 2, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.IntroCode.GDTitleObjects2[i].getVariables().getFromIndex(0).getAsNumber(), false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.IntroCode.GDTitleObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDTitleObjects2.length;i<l;++i) {
    if ( !(gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").isPlaying("looped_small")) ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDTitleObjects2[k] = gdjs.IntroCode.GDTitleObjects2[i];
        ++k;
    }
}
gdjs.IntroCode.GDTitleObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11253756);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.IntroCode.GDTitleObjects2 */
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").addObjectScaleTween3("looped_big", (gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Scale").getScale()) + 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.IntroCode.GDTitleObjects2[i].getVariables().getFromIndex(0).getAsNumber(), false, false);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Tween").addObjectAngleTween2("looped_angle1", -2, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.IntroCode.GDTitleObjects2[i].getVariables().getFromIndex(0).getAsNumber(), false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.IntroCode.GDButtonAudioObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDButtonAudioObjects2.length;i<l;++i) {
    if ( !(gdjs.IntroCode.GDButtonAudioObjects2[i].getBehavior("Tween").isPlaying("looped_audio_big")) ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDButtonAudioObjects2[k] = gdjs.IntroCode.GDButtonAudioObjects2[i];
        ++k;
    }
}
gdjs.IntroCode.GDButtonAudioObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12589796);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.IntroCode.GDButtonAudioObjects2 */
{for(var i = 0, len = gdjs.IntroCode.GDButtonAudioObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDButtonAudioObjects2[i].getBehavior("Tween").addObjectScaleTween3("looped_audio_small", (gdjs.IntroCode.GDButtonAudioObjects2[i].getBehavior("Scale").getScale()) - 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.2, false, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.IntroCode.GDButtonAudioObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDButtonAudioObjects1.length;i<l;++i) {
    if ( !(gdjs.IntroCode.GDButtonAudioObjects1[i].getBehavior("Tween").isPlaying("looped_audio_small")) ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDButtonAudioObjects1[k] = gdjs.IntroCode.GDButtonAudioObjects1[i];
        ++k;
    }
}
gdjs.IntroCode.GDButtonAudioObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11824172);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.IntroCode.GDButtonAudioObjects1 */
{for(var i = 0, len = gdjs.IntroCode.GDButtonAudioObjects1.length ;i < len;++i) {
    gdjs.IntroCode.GDButtonAudioObjects1[i].getBehavior("Tween").addObjectScaleTween3("looped_audio_big", (gdjs.IntroCode.GDButtonAudioObjects1[i].getBehavior("Scale").getScale()) + 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.2, false, false);
}
}
}

}


};gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDButtonAudioObjects3Objects = Hashtable.newFrom({"ButtonAudio": gdjs.IntroCode.GDButtonAudioObjects3});
gdjs.IntroCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game1.wav", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game2.wav", false, 100, 1);
}
}

}


};gdjs.IntroCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) <= 35;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) + (4));
}
}

}


};gdjs.IntroCode.eventsList12 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.IntroCode.GDOverlayObjects3, gdjs.IntroCode.GDOverlayObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntroCode.GDOverlayObjects4.length;i<l;++i) {
    if ( gdjs.IntroCode.GDOverlayObjects4[i].getBehavior("Opacity").getOpacity() <= 210 ) {
        isConditionTrue_0 = true;
        gdjs.IntroCode.GDOverlayObjects4[k] = gdjs.IntroCode.GDOverlayObjects4[i];
        ++k;
    }
}
gdjs.IntroCode.GDOverlayObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.IntroCode.GDOverlayObjects4 */
{for(var i = 0, len = gdjs.IntroCode.GDOverlayObjects4.length ;i < len;++i) {
    gdjs.IntroCode.GDOverlayObjects4[i].getBehavior("Opacity").setOpacity(gdjs.IntroCode.GDOverlayObjects4[i].getBehavior("Opacity").getOpacity() + (5));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) >= 1;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelPitch(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) - (0.8));
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) - (70));
}
}

}


};gdjs.IntroCode.eventsList13 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) < 1;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelPitch(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) + (0.8));
}
}

}


};gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDPauseObjects3Objects = Hashtable.newFrom({"Pause": gdjs.IntroCode.GDPauseObjects3});
gdjs.IntroCode.asyncCallback14950484 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(true);
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(14950484, gdjs.IntroCode.asyncCallback14950484);
gdjs.IntroCode.eventsList14 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.IntroCode.asyncCallback14950484(runtimeScene, asyncObjectsList)), 14950484, asyncObjectsList);
}
}

}


};gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDOverlayObjects2Objects = Hashtable.newFrom({"Overlay": gdjs.IntroCode.GDOverlayObjects2});
gdjs.IntroCode.asyncCallback9876700 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(false);
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(9876700, gdjs.IntroCode.asyncCallback9876700);
gdjs.IntroCode.eventsList15 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.IntroCode.asyncCallback9876700(runtimeScene, asyncObjectsList)), 9876700, asyncObjectsList);
}
}

}


};gdjs.IntroCode.eventsList16 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.IntroCode.GDButtonAudioObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDButtonAudioObjects3Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.variable.toggleVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3));
}

{ //Subevents
gdjs.IntroCode.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.IntroCode.GDButtonAudioObjects3);
{for(var i = 0, len = gdjs.IntroCode.GDButtonAudioObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDButtonAudioObjects3[i].getBehavior("Animation").setAnimationName("b");
}
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) - (4));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.IntroCode.GDButtonAudioObjects3);
{for(var i = 0, len = gdjs.IntroCode.GDButtonAudioObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDButtonAudioObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}

{ //Subevents
gdjs.IntroCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.IntroCode.GDOverlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title2"), gdjs.IntroCode.GDTitle2Objects3);
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Snow"), 0, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Objects"), 0, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Base Layer"), 0, 0.05));
}
{for(var i = 0, len = gdjs.IntroCode.GDTitle2Objects3.length ;i < len;++i) {
    gdjs.IntroCode.GDTitle2Objects3[i].getBehavior("Tween").addObjectPositionYTween2("Intro_Title2", 540, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.05, false);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDOverlayObjects3[i].setPosition(-100,-100);
}
}

{ //Subevents
gdjs.IntroCode.eventsList12(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.IntroCode.GDOverlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title2"), gdjs.IntroCode.GDTitle2Objects3);
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Snow"), 1, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Objects"), 1, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Base Layer"), 1, 0.05));
}
{for(var i = 0, len = gdjs.IntroCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDOverlayObjects3[i].getBehavior("Opacity").setOpacity(gdjs.IntroCode.GDOverlayObjects3[i].getBehavior("Opacity").getOpacity() - (10));
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitle2Objects3.length ;i < len;++i) {
    gdjs.IntroCode.GDTitle2Objects3[i].getBehavior("Tween").addObjectPositionYTween2("Outro_Title2", -280, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.05, false);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDOverlayObjects3[i].setPosition(-2000,-2000);
}
}

{ //Subevents
gdjs.IntroCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.IntroCode.GDPauseObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDPauseObjects3Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game1.wav", false, 100, 1);
}

{ //Subevents
gdjs.IntroCode.eventsList14(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.IntroCode.GDOverlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDOverlayObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game2.wav", false, 100, 1);
}

{ //Subevents
gdjs.IntroCode.eventsList15(runtimeScene);} //End of subevents
}

}


};gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDNewGameObjects2Objects = Hashtable.newFrom({"NewGame": gdjs.IntroCode.GDNewGameObjects2});
gdjs.IntroCode.asyncCallback9209484 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Register", false);
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(9209484, gdjs.IntroCode.asyncCallback9209484);
gdjs.IntroCode.eventsList17 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntroCode.asyncCallback9209484(runtimeScene, asyncObjectsList)), 9209484, asyncObjectsList);
}
}

}


};gdjs.IntroCode.asyncCallback12890588 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("NewGame"), gdjs.IntroCode.GDNewGameObjects3);

{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}

{ //Subevents
gdjs.IntroCode.eventsList17(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(12890588, gdjs.IntroCode.asyncCallback12890588);
gdjs.IntroCode.eventsList18 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
for (const obj of gdjs.IntroCode.GDNewGameObjects2) asyncObjectsList.addObject("NewGame", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.IntroCode.asyncCallback12890588(runtimeScene, asyncObjectsList)), 12890588, asyncObjectsList);
}
}

}


};gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDHighscoresObjects2Objects = Hashtable.newFrom({"Highscores": gdjs.IntroCode.GDHighscoresObjects2});
gdjs.IntroCode.asyncCallback10418972 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
{gdjs.evtTools.leaderboards.displayLeaderboard(runtimeScene, "1ecef63a-dc42-467e-96b0-09f5c31e3679", true);
}
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(10418972, gdjs.IntroCode.asyncCallback10418972);
gdjs.IntroCode.eventsList19 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.IntroCode.asyncCallback10418972(runtimeScene, asyncObjectsList)), 10418972, asyncObjectsList);
}
}

}


};gdjs.IntroCode.asyncCallback9682820 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntroCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Highscores"), gdjs.IntroCode.GDHighscoresObjects3);

{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects3.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}

{ //Subevents
gdjs.IntroCode.eventsList19(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.IntroCode.localVariables.length = 0;
}
gdjs.IntroCode.idToCallbackMap.set(9682820, gdjs.IntroCode.asyncCallback9682820);
gdjs.IntroCode.eventsList20 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntroCode.localVariables);
for (const obj of gdjs.IntroCode.GDHighscoresObjects2) asyncObjectsList.addObject("Highscores", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.IntroCode.asyncCallback9682820(runtimeScene, asyncObjectsList)), 9682820, asyncObjectsList);
}
}

}


};gdjs.IntroCode.eventsList21 = function(runtimeScene) {

{


gdjs.IntroCode.eventsList16(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("NewGame"), gdjs.IntroCode.GDNewGameObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDNewGameObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackTitle"), gdjs.IntroCode.GDBackTitleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Highscores"), gdjs.IntroCode.GDHighscoresObjects2);
/* Reuse gdjs.IntroCode.GDNewGameObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.IntroCode.GDTitleObjects2);
{gdjs.evtTools.sound.playSound(runtimeScene, "woodblocks.wav", false, 100, gdjs.randomFloatInRange(0.5, 1));
}
{for(var i = 0, len = gdjs.IntroCode.GDBackTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDBackTitleObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Physics2").applyAngularImpulse(200);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDBackTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDBackTitleObjects2[i].getBehavior("Physics2").applyPolarImpulse(gdjs.randomInRange(-180, 180), gdjs.randomInRange(100, 300), 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -2000, 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects2[i].getBehavior("Animation").setAnimationName("b");
}
}

{ //Subevents
gdjs.IntroCode.eventsList18(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Highscores"), gdjs.IntroCode.GDHighscoresObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDHighscoresObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackTitle"), gdjs.IntroCode.GDBackTitleObjects2);
/* Reuse gdjs.IntroCode.GDHighscoresObjects2 */
gdjs.copyArray(runtimeScene.getObjects("NewGame"), gdjs.IntroCode.GDNewGameObjects2);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.IntroCode.GDTitleObjects2);
{gdjs.evtTools.sound.playSound(runtimeScene, "woodblocks.wav", false, 100, gdjs.randomFloatInRange(0.5, 1));
}
{for(var i = 0, len = gdjs.IntroCode.GDBackTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDBackTitleObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Physics2").applyAngularImpulse(200);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDBackTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDBackTitleObjects2[i].getBehavior("Physics2").applyPolarImpulse(gdjs.randomInRange(-180, 180), gdjs.randomInRange(100, 300), 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDNewGameObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDNewGameObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -2000, 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDTitleObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.IntroCode.GDHighscoresObjects2.length ;i < len;++i) {
    gdjs.IntroCode.GDHighscoresObjects2[i].getBehavior("Animation").setAnimationName("b");
}
}

{ //Subevents
gdjs.IntroCode.eventsList20(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.leaderboards.hasPlayerJustClosedLeaderboardView();
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Intro", false);
}
}

}


};gdjs.IntroCode.eventsList22 = function(runtimeScene) {

{


gdjs.IntroCode.eventsList0(runtimeScene);
}


{


gdjs.IntroCode.eventsList3(runtimeScene);
}


{


gdjs.IntroCode.eventsList8(runtimeScene);
}


{


gdjs.IntroCode.eventsList9(runtimeScene);
}


{


gdjs.IntroCode.eventsList21(runtimeScene);
}


};

gdjs.IntroCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntroCode.GDBackgroundObjects1.length = 0;
gdjs.IntroCode.GDBackgroundObjects2.length = 0;
gdjs.IntroCode.GDBackgroundObjects3.length = 0;
gdjs.IntroCode.GDBackgroundObjects4.length = 0;
gdjs.IntroCode.GDBackgroundObjects5.length = 0;
gdjs.IntroCode.GDTitleObjects1.length = 0;
gdjs.IntroCode.GDTitleObjects2.length = 0;
gdjs.IntroCode.GDTitleObjects3.length = 0;
gdjs.IntroCode.GDTitleObjects4.length = 0;
gdjs.IntroCode.GDTitleObjects5.length = 0;
gdjs.IntroCode.GDButtonAudioObjects1.length = 0;
gdjs.IntroCode.GDButtonAudioObjects2.length = 0;
gdjs.IntroCode.GDButtonAudioObjects3.length = 0;
gdjs.IntroCode.GDButtonAudioObjects4.length = 0;
gdjs.IntroCode.GDButtonAudioObjects5.length = 0;
gdjs.IntroCode.GDBackTitleObjects1.length = 0;
gdjs.IntroCode.GDBackTitleObjects2.length = 0;
gdjs.IntroCode.GDBackTitleObjects3.length = 0;
gdjs.IntroCode.GDBackTitleObjects4.length = 0;
gdjs.IntroCode.GDBackTitleObjects5.length = 0;
gdjs.IntroCode.GDTreesBackObjects1.length = 0;
gdjs.IntroCode.GDTreesBackObjects2.length = 0;
gdjs.IntroCode.GDTreesBackObjects3.length = 0;
gdjs.IntroCode.GDTreesBackObjects4.length = 0;
gdjs.IntroCode.GDTreesBackObjects5.length = 0;
gdjs.IntroCode.GDTreesFrontObjects1.length = 0;
gdjs.IntroCode.GDTreesFrontObjects2.length = 0;
gdjs.IntroCode.GDTreesFrontObjects3.length = 0;
gdjs.IntroCode.GDTreesFrontObjects4.length = 0;
gdjs.IntroCode.GDTreesFrontObjects5.length = 0;
gdjs.IntroCode.GDMalletObjects1.length = 0;
gdjs.IntroCode.GDMalletObjects2.length = 0;
gdjs.IntroCode.GDMalletObjects3.length = 0;
gdjs.IntroCode.GDMalletObjects4.length = 0;
gdjs.IntroCode.GDMalletObjects5.length = 0;
gdjs.IntroCode.GDEffectObjects1.length = 0;
gdjs.IntroCode.GDEffectObjects2.length = 0;
gdjs.IntroCode.GDEffectObjects3.length = 0;
gdjs.IntroCode.GDEffectObjects4.length = 0;
gdjs.IntroCode.GDEffectObjects5.length = 0;
gdjs.IntroCode.GDSnowObjects1.length = 0;
gdjs.IntroCode.GDSnowObjects2.length = 0;
gdjs.IntroCode.GDSnowObjects3.length = 0;
gdjs.IntroCode.GDSnowObjects4.length = 0;
gdjs.IntroCode.GDSnowObjects5.length = 0;
gdjs.IntroCode.GDNewGameObjects1.length = 0;
gdjs.IntroCode.GDNewGameObjects2.length = 0;
gdjs.IntroCode.GDNewGameObjects3.length = 0;
gdjs.IntroCode.GDNewGameObjects4.length = 0;
gdjs.IntroCode.GDNewGameObjects5.length = 0;
gdjs.IntroCode.GDPauseObjects1.length = 0;
gdjs.IntroCode.GDPauseObjects2.length = 0;
gdjs.IntroCode.GDPauseObjects3.length = 0;
gdjs.IntroCode.GDPauseObjects4.length = 0;
gdjs.IntroCode.GDPauseObjects5.length = 0;
gdjs.IntroCode.GDOverlayObjects1.length = 0;
gdjs.IntroCode.GDOverlayObjects2.length = 0;
gdjs.IntroCode.GDOverlayObjects3.length = 0;
gdjs.IntroCode.GDOverlayObjects4.length = 0;
gdjs.IntroCode.GDOverlayObjects5.length = 0;
gdjs.IntroCode.GDTitle2Objects1.length = 0;
gdjs.IntroCode.GDTitle2Objects2.length = 0;
gdjs.IntroCode.GDTitle2Objects3.length = 0;
gdjs.IntroCode.GDTitle2Objects4.length = 0;
gdjs.IntroCode.GDTitle2Objects5.length = 0;
gdjs.IntroCode.GDRockObjects1.length = 0;
gdjs.IntroCode.GDRockObjects2.length = 0;
gdjs.IntroCode.GDRockObjects3.length = 0;
gdjs.IntroCode.GDRockObjects4.length = 0;
gdjs.IntroCode.GDRockObjects5.length = 0;
gdjs.IntroCode.GDHighscoresObjects1.length = 0;
gdjs.IntroCode.GDHighscoresObjects2.length = 0;
gdjs.IntroCode.GDHighscoresObjects3.length = 0;
gdjs.IntroCode.GDHighscoresObjects4.length = 0;
gdjs.IntroCode.GDHighscoresObjects5.length = 0;
gdjs.IntroCode.GDMountainObjects1.length = 0;
gdjs.IntroCode.GDMountainObjects2.length = 0;
gdjs.IntroCode.GDMountainObjects3.length = 0;
gdjs.IntroCode.GDMountainObjects4.length = 0;
gdjs.IntroCode.GDMountainObjects5.length = 0;
gdjs.IntroCode.GDLogoObjects1.length = 0;
gdjs.IntroCode.GDLogoObjects2.length = 0;
gdjs.IntroCode.GDLogoObjects3.length = 0;
gdjs.IntroCode.GDLogoObjects4.length = 0;
gdjs.IntroCode.GDLogoObjects5.length = 0;

gdjs.IntroCode.eventsList22(runtimeScene);
gdjs.IntroCode.GDBackgroundObjects1.length = 0;
gdjs.IntroCode.GDBackgroundObjects2.length = 0;
gdjs.IntroCode.GDBackgroundObjects3.length = 0;
gdjs.IntroCode.GDBackgroundObjects4.length = 0;
gdjs.IntroCode.GDBackgroundObjects5.length = 0;
gdjs.IntroCode.GDTitleObjects1.length = 0;
gdjs.IntroCode.GDTitleObjects2.length = 0;
gdjs.IntroCode.GDTitleObjects3.length = 0;
gdjs.IntroCode.GDTitleObjects4.length = 0;
gdjs.IntroCode.GDTitleObjects5.length = 0;
gdjs.IntroCode.GDButtonAudioObjects1.length = 0;
gdjs.IntroCode.GDButtonAudioObjects2.length = 0;
gdjs.IntroCode.GDButtonAudioObjects3.length = 0;
gdjs.IntroCode.GDButtonAudioObjects4.length = 0;
gdjs.IntroCode.GDButtonAudioObjects5.length = 0;
gdjs.IntroCode.GDBackTitleObjects1.length = 0;
gdjs.IntroCode.GDBackTitleObjects2.length = 0;
gdjs.IntroCode.GDBackTitleObjects3.length = 0;
gdjs.IntroCode.GDBackTitleObjects4.length = 0;
gdjs.IntroCode.GDBackTitleObjects5.length = 0;
gdjs.IntroCode.GDTreesBackObjects1.length = 0;
gdjs.IntroCode.GDTreesBackObjects2.length = 0;
gdjs.IntroCode.GDTreesBackObjects3.length = 0;
gdjs.IntroCode.GDTreesBackObjects4.length = 0;
gdjs.IntroCode.GDTreesBackObjects5.length = 0;
gdjs.IntroCode.GDTreesFrontObjects1.length = 0;
gdjs.IntroCode.GDTreesFrontObjects2.length = 0;
gdjs.IntroCode.GDTreesFrontObjects3.length = 0;
gdjs.IntroCode.GDTreesFrontObjects4.length = 0;
gdjs.IntroCode.GDTreesFrontObjects5.length = 0;
gdjs.IntroCode.GDMalletObjects1.length = 0;
gdjs.IntroCode.GDMalletObjects2.length = 0;
gdjs.IntroCode.GDMalletObjects3.length = 0;
gdjs.IntroCode.GDMalletObjects4.length = 0;
gdjs.IntroCode.GDMalletObjects5.length = 0;
gdjs.IntroCode.GDEffectObjects1.length = 0;
gdjs.IntroCode.GDEffectObjects2.length = 0;
gdjs.IntroCode.GDEffectObjects3.length = 0;
gdjs.IntroCode.GDEffectObjects4.length = 0;
gdjs.IntroCode.GDEffectObjects5.length = 0;
gdjs.IntroCode.GDSnowObjects1.length = 0;
gdjs.IntroCode.GDSnowObjects2.length = 0;
gdjs.IntroCode.GDSnowObjects3.length = 0;
gdjs.IntroCode.GDSnowObjects4.length = 0;
gdjs.IntroCode.GDSnowObjects5.length = 0;
gdjs.IntroCode.GDNewGameObjects1.length = 0;
gdjs.IntroCode.GDNewGameObjects2.length = 0;
gdjs.IntroCode.GDNewGameObjects3.length = 0;
gdjs.IntroCode.GDNewGameObjects4.length = 0;
gdjs.IntroCode.GDNewGameObjects5.length = 0;
gdjs.IntroCode.GDPauseObjects1.length = 0;
gdjs.IntroCode.GDPauseObjects2.length = 0;
gdjs.IntroCode.GDPauseObjects3.length = 0;
gdjs.IntroCode.GDPauseObjects4.length = 0;
gdjs.IntroCode.GDPauseObjects5.length = 0;
gdjs.IntroCode.GDOverlayObjects1.length = 0;
gdjs.IntroCode.GDOverlayObjects2.length = 0;
gdjs.IntroCode.GDOverlayObjects3.length = 0;
gdjs.IntroCode.GDOverlayObjects4.length = 0;
gdjs.IntroCode.GDOverlayObjects5.length = 0;
gdjs.IntroCode.GDTitle2Objects1.length = 0;
gdjs.IntroCode.GDTitle2Objects2.length = 0;
gdjs.IntroCode.GDTitle2Objects3.length = 0;
gdjs.IntroCode.GDTitle2Objects4.length = 0;
gdjs.IntroCode.GDTitle2Objects5.length = 0;
gdjs.IntroCode.GDRockObjects1.length = 0;
gdjs.IntroCode.GDRockObjects2.length = 0;
gdjs.IntroCode.GDRockObjects3.length = 0;
gdjs.IntroCode.GDRockObjects4.length = 0;
gdjs.IntroCode.GDRockObjects5.length = 0;
gdjs.IntroCode.GDHighscoresObjects1.length = 0;
gdjs.IntroCode.GDHighscoresObjects2.length = 0;
gdjs.IntroCode.GDHighscoresObjects3.length = 0;
gdjs.IntroCode.GDHighscoresObjects4.length = 0;
gdjs.IntroCode.GDHighscoresObjects5.length = 0;
gdjs.IntroCode.GDMountainObjects1.length = 0;
gdjs.IntroCode.GDMountainObjects2.length = 0;
gdjs.IntroCode.GDMountainObjects3.length = 0;
gdjs.IntroCode.GDMountainObjects4.length = 0;
gdjs.IntroCode.GDMountainObjects5.length = 0;
gdjs.IntroCode.GDLogoObjects1.length = 0;
gdjs.IntroCode.GDLogoObjects2.length = 0;
gdjs.IntroCode.GDLogoObjects3.length = 0;
gdjs.IntroCode.GDLogoObjects4.length = 0;
gdjs.IntroCode.GDLogoObjects5.length = 0;


return;

}

gdjs['IntroCode'] = gdjs.IntroCode;
