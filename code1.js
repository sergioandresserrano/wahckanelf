gdjs.RegisterCode = {};
gdjs.RegisterCode.localVariables = [];
gdjs.RegisterCode.idToCallbackMap = new Map();
gdjs.RegisterCode.GDBackgroundObjects1= [];
gdjs.RegisterCode.GDBackgroundObjects2= [];
gdjs.RegisterCode.GDBackgroundObjects3= [];
gdjs.RegisterCode.GDBackgroundObjects4= [];
gdjs.RegisterCode.GDBackgroundObjects5= [];
gdjs.RegisterCode.GDTitleObjects1= [];
gdjs.RegisterCode.GDTitleObjects2= [];
gdjs.RegisterCode.GDTitleObjects3= [];
gdjs.RegisterCode.GDTitleObjects4= [];
gdjs.RegisterCode.GDTitleObjects5= [];
gdjs.RegisterCode.GDButtonAudioObjects1= [];
gdjs.RegisterCode.GDButtonAudioObjects2= [];
gdjs.RegisterCode.GDButtonAudioObjects3= [];
gdjs.RegisterCode.GDButtonAudioObjects4= [];
gdjs.RegisterCode.GDButtonAudioObjects5= [];
gdjs.RegisterCode.GDBackTitleObjects1= [];
gdjs.RegisterCode.GDBackTitleObjects2= [];
gdjs.RegisterCode.GDBackTitleObjects3= [];
gdjs.RegisterCode.GDBackTitleObjects4= [];
gdjs.RegisterCode.GDBackTitleObjects5= [];
gdjs.RegisterCode.GDTreesBackObjects1= [];
gdjs.RegisterCode.GDTreesBackObjects2= [];
gdjs.RegisterCode.GDTreesBackObjects3= [];
gdjs.RegisterCode.GDTreesBackObjects4= [];
gdjs.RegisterCode.GDTreesBackObjects5= [];
gdjs.RegisterCode.GDTreesFrontObjects1= [];
gdjs.RegisterCode.GDTreesFrontObjects2= [];
gdjs.RegisterCode.GDTreesFrontObjects3= [];
gdjs.RegisterCode.GDTreesFrontObjects4= [];
gdjs.RegisterCode.GDTreesFrontObjects5= [];
gdjs.RegisterCode.GDMalletObjects1= [];
gdjs.RegisterCode.GDMalletObjects2= [];
gdjs.RegisterCode.GDMalletObjects3= [];
gdjs.RegisterCode.GDMalletObjects4= [];
gdjs.RegisterCode.GDMalletObjects5= [];
gdjs.RegisterCode.GDEffectObjects1= [];
gdjs.RegisterCode.GDEffectObjects2= [];
gdjs.RegisterCode.GDEffectObjects3= [];
gdjs.RegisterCode.GDEffectObjects4= [];
gdjs.RegisterCode.GDEffectObjects5= [];
gdjs.RegisterCode.GDSnowObjects1= [];
gdjs.RegisterCode.GDSnowObjects2= [];
gdjs.RegisterCode.GDSnowObjects3= [];
gdjs.RegisterCode.GDSnowObjects4= [];
gdjs.RegisterCode.GDSnowObjects5= [];
gdjs.RegisterCode.GDNewGameObjects1= [];
gdjs.RegisterCode.GDNewGameObjects2= [];
gdjs.RegisterCode.GDNewGameObjects3= [];
gdjs.RegisterCode.GDNewGameObjects4= [];
gdjs.RegisterCode.GDNewGameObjects5= [];
gdjs.RegisterCode.GDPauseObjects1= [];
gdjs.RegisterCode.GDPauseObjects2= [];
gdjs.RegisterCode.GDPauseObjects3= [];
gdjs.RegisterCode.GDPauseObjects4= [];
gdjs.RegisterCode.GDPauseObjects5= [];
gdjs.RegisterCode.GDOverlayObjects1= [];
gdjs.RegisterCode.GDOverlayObjects2= [];
gdjs.RegisterCode.GDOverlayObjects3= [];
gdjs.RegisterCode.GDOverlayObjects4= [];
gdjs.RegisterCode.GDOverlayObjects5= [];
gdjs.RegisterCode.GDTitle2Objects1= [];
gdjs.RegisterCode.GDTitle2Objects2= [];
gdjs.RegisterCode.GDTitle2Objects3= [];
gdjs.RegisterCode.GDTitle2Objects4= [];
gdjs.RegisterCode.GDTitle2Objects5= [];
gdjs.RegisterCode.GDRockObjects1= [];
gdjs.RegisterCode.GDRockObjects2= [];
gdjs.RegisterCode.GDRockObjects3= [];
gdjs.RegisterCode.GDRockObjects4= [];
gdjs.RegisterCode.GDRockObjects5= [];
gdjs.RegisterCode.GDHighscoresObjects1= [];
gdjs.RegisterCode.GDHighscoresObjects2= [];
gdjs.RegisterCode.GDHighscoresObjects3= [];
gdjs.RegisterCode.GDHighscoresObjects4= [];
gdjs.RegisterCode.GDHighscoresObjects5= [];
gdjs.RegisterCode.GDMountainObjects1= [];
gdjs.RegisterCode.GDMountainObjects2= [];
gdjs.RegisterCode.GDMountainObjects3= [];
gdjs.RegisterCode.GDMountainObjects4= [];
gdjs.RegisterCode.GDMountainObjects5= [];
gdjs.RegisterCode.GDTitle4Objects1= [];
gdjs.RegisterCode.GDTitle4Objects2= [];
gdjs.RegisterCode.GDTitle4Objects3= [];
gdjs.RegisterCode.GDTitle4Objects4= [];
gdjs.RegisterCode.GDTitle4Objects5= [];
gdjs.RegisterCode.GDInstructionsObjects1= [];
gdjs.RegisterCode.GDInstructionsObjects2= [];
gdjs.RegisterCode.GDInstructionsObjects3= [];
gdjs.RegisterCode.GDInstructionsObjects4= [];
gdjs.RegisterCode.GDInstructionsObjects5= [];
gdjs.RegisterCode.GDInitialsObjects1= [];
gdjs.RegisterCode.GDInitialsObjects2= [];
gdjs.RegisterCode.GDInitialsObjects3= [];
gdjs.RegisterCode.GDInitialsObjects4= [];
gdjs.RegisterCode.GDInitialsObjects5= [];
gdjs.RegisterCode.GDErrorObjects1= [];
gdjs.RegisterCode.GDErrorObjects2= [];
gdjs.RegisterCode.GDErrorObjects3= [];
gdjs.RegisterCode.GDErrorObjects4= [];
gdjs.RegisterCode.GDErrorObjects5= [];
gdjs.RegisterCode.GDGoBackObjects1= [];
gdjs.RegisterCode.GDGoBackObjects2= [];
gdjs.RegisterCode.GDGoBackObjects3= [];
gdjs.RegisterCode.GDGoBackObjects4= [];
gdjs.RegisterCode.GDGoBackObjects5= [];
gdjs.RegisterCode.GDLogoObjects1= [];
gdjs.RegisterCode.GDLogoObjects2= [];
gdjs.RegisterCode.GDLogoObjects3= [];
gdjs.RegisterCode.GDLogoObjects4= [];
gdjs.RegisterCode.GDLogoObjects5= [];


gdjs.RegisterCode.eventsList0 = function(runtimeScene) {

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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Register", false);
}
}

}


};gdjs.RegisterCode.asyncCallback13413476 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Initials"), gdjs.RegisterCode.GDInitialsObjects2);

gdjs.copyArray(runtimeScene.getObjects("Instructions"), gdjs.RegisterCode.GDInstructionsObjects2);
{for(var i = 0, len = gdjs.RegisterCode.GDInitialsObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDInitialsObjects2[i].getBehavior("Tween").addObjectPositionXTween2("intro_ani_title", 711, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDInstructionsObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDInstructionsObjects2[i].getBehavior("Tween").addObjectPositionXTween2("intro_ani_title", 960, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13413476, gdjs.RegisterCode.asyncCallback13413476);
gdjs.RegisterCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
for (const obj of gdjs.RegisterCode.GDInitialsObjects1) asyncObjectsList.addObject("Initials", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13413476(runtimeScene, asyncObjectsList)), 13413476, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackTitle"), gdjs.RegisterCode.GDBackTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Initials"), gdjs.RegisterCode.GDInitialsObjects1);
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.RegisterCode.GDMalletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Title4"), gdjs.RegisterCode.GDTitle4Objects1);
{gdjs.evtTools.window.setWindowSize(runtimeScene, 1280, 720, false);
}
{gdjs.evtTools.window.centerWindow(runtimeScene);
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
{for(var i = 0, len = gdjs.RegisterCode.GDInitialsObjects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDInitialsObjects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(2).getAsString());
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDBackTitleObjects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDBackTitleObjects1[i].getBehavior("Physics2").setGravity(0, 20);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects1[i].setAngle(-20);
}
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", 1);
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", 1);
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", 1);
}
{for(var i = 0, len = gdjs.RegisterCode.GDBackTitleObjects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDBackTitleObjects1[i].getBehavior("Tween").addObjectPositionYTween2("intro_ani_title", 540, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects1[i].getBehavior("Tween").addObjectPositionYTween2("intro_ani_title", 270, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}

{ //Subevents
gdjs.RegisterCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.RegisterCode.asyncCallback13416484 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Mallet"), gdjs.RegisterCode.GDMalletObjects3);

{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects3[i].setAngle(-20);
}
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13416484, gdjs.RegisterCode.asyncCallback13416484);
gdjs.RegisterCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
for (const obj of gdjs.RegisterCode.GDMalletObjects2) asyncObjectsList.addObject("Mallet", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13416484(runtimeScene, asyncObjectsList)), 13416484, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDEffectObjects2Objects = Hashtable.newFrom({"Effect": gdjs.RegisterCode.GDEffectObjects2});
gdjs.RegisterCode.asyncCallback13421956 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Title4"), gdjs.RegisterCode.GDTitle4Objects4);

{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects4.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects4[i].returnVariable(gdjs.RegisterCode.GDTitle4Objects4[i].getVariables().getFromIndex(0)).setNumber(0.4);
}
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13421956, gdjs.RegisterCode.asyncCallback13421956);
gdjs.RegisterCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
for (const obj of gdjs.RegisterCode.GDTitle4Objects3) asyncObjectsList.addObject("Title4", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.8), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13421956(runtimeScene, asyncObjectsList)), 13421956, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.eventsList5 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(gdjs.RegisterCode.GDEffectObjects2, gdjs.RegisterCode.GDEffectObjects3);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDEffectObjects3.length;i<l;++i) {
    if ( gdjs.RegisterCode.GDEffectObjects3[i].getBehavior("Scale").getScale() > 1.1 ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDEffectObjects3[k] = gdjs.RegisterCode.GDEffectObjects3[i];
        ++k;
    }
}
gdjs.RegisterCode.GDEffectObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Title4"), gdjs.RegisterCode.GDTitle4Objects3);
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
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects3[i].returnVariable(gdjs.RegisterCode.GDTitle4Objects3[i].getVariables().getFromIndex(0)).setNumber(0.1);
}
}

{ //Subevents
gdjs.RegisterCode.eventsList4(runtimeScene);} //End of subevents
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

};gdjs.RegisterCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.RegisterCode.GDEffectObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDEffectObjects2Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), "Overlay");
}
{for(var i = 0, len = gdjs.RegisterCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDEffectObjects2[i].getBehavior("Scale").setScale(gdjs.randomInRange(1, 1.2));
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDEffectObjects2[i].setAngle(gdjs.randomInRange(0, 360));
}
}

{ //Subevents
gdjs.RegisterCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.RegisterCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Effect"), gdjs.RegisterCode.GDEffectObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.RegisterCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDEffectObjects2[i].setZOrder(90);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects2[i].setZOrder(100);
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
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.RegisterCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects2[i].getBehavior("Animation").setAnimationName("b");
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects2[i].setAngle(0);
}
}

{ //Subevents
gdjs.RegisterCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.RegisterCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects2[i].getBehavior("Animation").setAnimationName("a");
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDMalletObjects2[i].setAngle(-20);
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
gdjs.RegisterCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Effect"), gdjs.RegisterCode.GDEffectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDEffectObjects1.length;i<l;++i) {
    if ( gdjs.RegisterCode.GDEffectObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDEffectObjects1[k] = gdjs.RegisterCode.GDEffectObjects1[i];
        ++k;
    }
}
gdjs.RegisterCode.GDEffectObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.RegisterCode.GDEffectObjects1 */
{for(var i = 0, len = gdjs.RegisterCode.GDEffectObjects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDEffectObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.RegisterCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Title4"), gdjs.RegisterCode.GDTitle4Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDTitle4Objects2.length;i<l;++i) {
    if ( !(gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Tween").isPlaying("looped_big")) ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDTitle4Objects2[k] = gdjs.RegisterCode.GDTitle4Objects2[i];
        ++k;
    }
}
gdjs.RegisterCode.GDTitle4Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13425212);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.RegisterCode.GDTitle4Objects2 */
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Tween").addObjectScaleTween3("looped_small", (gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Scale").getScale()) - 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.RegisterCode.GDTitle4Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Tween").addObjectAngleTween2("looped_angle1", 2, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.RegisterCode.GDTitle4Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Title4"), gdjs.RegisterCode.GDTitle4Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDTitle4Objects2.length;i<l;++i) {
    if ( !(gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Tween").isPlaying("looped_small")) ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDTitle4Objects2[k] = gdjs.RegisterCode.GDTitle4Objects2[i];
        ++k;
    }
}
gdjs.RegisterCode.GDTitle4Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13427052);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.RegisterCode.GDTitle4Objects2 */
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Tween").addObjectScaleTween3("looped_big", (gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Scale").getScale()) + 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.RegisterCode.GDTitle4Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects2[i].getBehavior("Tween").addObjectAngleTween2("looped_angle1", -2, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.RegisterCode.GDTitle4Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.RegisterCode.GDButtonAudioObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDButtonAudioObjects2.length;i<l;++i) {
    if ( !(gdjs.RegisterCode.GDButtonAudioObjects2[i].getBehavior("Tween").isPlaying("looped_audio_big")) ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDButtonAudioObjects2[k] = gdjs.RegisterCode.GDButtonAudioObjects2[i];
        ++k;
    }
}
gdjs.RegisterCode.GDButtonAudioObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13428788);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.RegisterCode.GDButtonAudioObjects2 */
{for(var i = 0, len = gdjs.RegisterCode.GDButtonAudioObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDButtonAudioObjects2[i].getBehavior("Tween").addObjectScaleTween3("looped_audio_small", (gdjs.RegisterCode.GDButtonAudioObjects2[i].getBehavior("Scale").getScale()) - 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.2, false, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.RegisterCode.GDButtonAudioObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDButtonAudioObjects1.length;i<l;++i) {
    if ( !(gdjs.RegisterCode.GDButtonAudioObjects1[i].getBehavior("Tween").isPlaying("looped_audio_small")) ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDButtonAudioObjects1[k] = gdjs.RegisterCode.GDButtonAudioObjects1[i];
        ++k;
    }
}
gdjs.RegisterCode.GDButtonAudioObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13429316);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.RegisterCode.GDButtonAudioObjects1 */
{for(var i = 0, len = gdjs.RegisterCode.GDButtonAudioObjects1.length ;i < len;++i) {
    gdjs.RegisterCode.GDButtonAudioObjects1[i].getBehavior("Tween").addObjectScaleTween3("looped_audio_big", (gdjs.RegisterCode.GDButtonAudioObjects1[i].getBehavior("Scale").getScale()) + 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.2, false, false);
}
}
}

}


};gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDButtonAudioObjects3Objects = Hashtable.newFrom({"ButtonAudio": gdjs.RegisterCode.GDButtonAudioObjects3});
gdjs.RegisterCode.eventsList9 = function(runtimeScene) {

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


};gdjs.RegisterCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) <= 35;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) + (4));
}
}

}


};gdjs.RegisterCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.RegisterCode.GDOverlayObjects3, gdjs.RegisterCode.GDOverlayObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.RegisterCode.GDOverlayObjects4.length;i<l;++i) {
    if ( gdjs.RegisterCode.GDOverlayObjects4[i].getBehavior("Opacity").getOpacity() <= 210 ) {
        isConditionTrue_0 = true;
        gdjs.RegisterCode.GDOverlayObjects4[k] = gdjs.RegisterCode.GDOverlayObjects4[i];
        ++k;
    }
}
gdjs.RegisterCode.GDOverlayObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.RegisterCode.GDOverlayObjects4 */
{for(var i = 0, len = gdjs.RegisterCode.GDOverlayObjects4.length ;i < len;++i) {
    gdjs.RegisterCode.GDOverlayObjects4[i].getBehavior("Opacity").setOpacity(gdjs.RegisterCode.GDOverlayObjects4[i].getBehavior("Opacity").getOpacity() + (5));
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


};gdjs.RegisterCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) < 1;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelPitch(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) + (0.8));
}
}

}


};gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDPauseObjects3Objects = Hashtable.newFrom({"Pause": gdjs.RegisterCode.GDPauseObjects3});
gdjs.RegisterCode.asyncCallback13442652 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Initials"), gdjs.RegisterCode.GDInitialsObjects4);
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(true);
}
{for(var i = 0, len = gdjs.RegisterCode.GDInitialsObjects4.length ;i < len;++i) {
    gdjs.RegisterCode.GDInitialsObjects4[i].setPosition(-2000,-2000);
}
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13442652, gdjs.RegisterCode.asyncCallback13442652);
gdjs.RegisterCode.eventsList13 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13442652(runtimeScene, asyncObjectsList)), 13442652, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDOverlayObjects2Objects = Hashtable.newFrom({"Overlay": gdjs.RegisterCode.GDOverlayObjects2});
gdjs.RegisterCode.asyncCallback13444244 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Initials"), gdjs.RegisterCode.GDInitialsObjects3);
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.RegisterCode.GDInitialsObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDInitialsObjects3[i].setPosition(711,490);
}
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13444244, gdjs.RegisterCode.asyncCallback13444244);
gdjs.RegisterCode.eventsList14 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13444244(runtimeScene, asyncObjectsList)), 13444244, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.eventsList15 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.RegisterCode.GDButtonAudioObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDButtonAudioObjects3Objects, runtimeScene, true, false, true);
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
gdjs.RegisterCode.eventsList9(runtimeScene);} //End of subevents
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
gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.RegisterCode.GDButtonAudioObjects3);
{for(var i = 0, len = gdjs.RegisterCode.GDButtonAudioObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDButtonAudioObjects3[i].getBehavior("Animation").setAnimationName("b");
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
gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.RegisterCode.GDButtonAudioObjects3);
{for(var i = 0, len = gdjs.RegisterCode.GDButtonAudioObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDButtonAudioObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}

{ //Subevents
gdjs.RegisterCode.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.RegisterCode.GDOverlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title2"), gdjs.RegisterCode.GDTitle2Objects3);
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Snow"), 0, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Objects"), 0, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Base Layer"), 0, 0.05));
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle2Objects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle2Objects3[i].getBehavior("Tween").addObjectPositionYTween2("Intro_Title2", 540, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.05, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDOverlayObjects3[i].setPosition(-100,-100);
}
}

{ //Subevents
gdjs.RegisterCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.RegisterCode.GDOverlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title2"), gdjs.RegisterCode.GDTitle2Objects3);
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Snow"), 1, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Objects"), 1, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Base Layer"), 1, 0.05));
}
{for(var i = 0, len = gdjs.RegisterCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDOverlayObjects3[i].getBehavior("Opacity").setOpacity(gdjs.RegisterCode.GDOverlayObjects3[i].getBehavior("Opacity").getOpacity() - (10));
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle2Objects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle2Objects3[i].getBehavior("Tween").addObjectPositionYTween2("Outro_Title2", -280, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.05, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDOverlayObjects3[i].setPosition(-2000,-2000);
}
}

{ //Subevents
gdjs.RegisterCode.eventsList12(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.RegisterCode.GDPauseObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDPauseObjects3Objects, runtimeScene, true, false, true);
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
gdjs.RegisterCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.RegisterCode.GDOverlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDOverlayObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game2.wav", false, 100, 1);
}

{ //Subevents
gdjs.RegisterCode.eventsList14(runtimeScene);} //End of subevents
}

}


};gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDInstructionsObjects2Objects = Hashtable.newFrom({"Instructions": gdjs.RegisterCode.GDInstructionsObjects2});
gdjs.RegisterCode.asyncCallback13449612 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Instructions", false);
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13449612, gdjs.RegisterCode.asyncCallback13449612);
gdjs.RegisterCode.eventsList16 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13449612(runtimeScene, asyncObjectsList)), 13449612, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.asyncCallback13449364 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Initials"), gdjs.RegisterCode.GDInitialsObjects4);

gdjs.copyArray(asyncObjectsList.getObjects("Instructions"), gdjs.RegisterCode.GDInstructionsObjects4);

{for(var i = 0, len = gdjs.RegisterCode.GDInstructionsObjects4.length ;i < len;++i) {
    gdjs.RegisterCode.GDInstructionsObjects4[i].getBehavior("Animation").setAnimationName("a");
}
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setString((( gdjs.RegisterCode.GDInitialsObjects4.length === 0 ) ? "" :gdjs.RegisterCode.GDInitialsObjects4[0].getBehavior("Text").getText()));
}

{ //Subevents
gdjs.RegisterCode.eventsList16(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13449364, gdjs.RegisterCode.asyncCallback13449364);
gdjs.RegisterCode.eventsList17 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
for (const obj of gdjs.RegisterCode.GDInitialsObjects3) asyncObjectsList.addObject("Initials", obj);
for (const obj of gdjs.RegisterCode.GDInstructionsObjects3) asyncObjectsList.addObject("Instructions", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13449364(runtimeScene, asyncObjectsList)), 13449364, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.eventsList18 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("Initials"), gdjs.RegisterCode.GDInitialsObjects3);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__InputValidation__IsOnlyLetters.func(runtimeScene, (( gdjs.RegisterCode.GDInitialsObjects3.length === 0 ) ? "" :gdjs.RegisterCode.GDInitialsObjects3[0].getBehavior("Text").getText()), null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackTitle"), gdjs.RegisterCode.GDBackTitleObjects3);
gdjs.copyArray(runtimeScene.getObjects("Error"), gdjs.RegisterCode.GDErrorObjects3);
/* Reuse gdjs.RegisterCode.GDInitialsObjects3 */
gdjs.copyArray(gdjs.RegisterCode.GDInstructionsObjects2, gdjs.RegisterCode.GDInstructionsObjects3);

gdjs.copyArray(runtimeScene.getObjects("Title4"), gdjs.RegisterCode.GDTitle4Objects3);
{gdjs.evtTools.sound.playSound(runtimeScene, "woodblocks.wav", false, 100, gdjs.randomFloatInRange(0.5, 1));
}
{for(var i = 0, len = gdjs.RegisterCode.GDInitialsObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDInitialsObjects3[i].getBehavior("Tween").addObjectPositionYTween2("Ani", 1200, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDBackTitleObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDBackTitleObjects3[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDInstructionsObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDInstructionsObjects3[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects3[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDErrorObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDErrorObjects3[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects3[i].getBehavior("Physics2").applyAngularImpulse(200);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDBackTitleObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDBackTitleObjects3[i].getBehavior("Physics2").applyPolarImpulse(gdjs.randomInRange(-180, 180), gdjs.randomInRange(100, 300), 0, 0);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDInstructionsObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDInstructionsObjects3[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDTitle4Objects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDTitle4Objects3[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDErrorObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDErrorObjects3[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.RegisterCode.GDInstructionsObjects3.length ;i < len;++i) {
    gdjs.RegisterCode.GDInstructionsObjects3[i].getBehavior("Animation").setAnimationName("b");
}
}

{ //Subevents
gdjs.RegisterCode.eventsList17(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("Error"), gdjs.RegisterCode.GDErrorObjects2);
{gdjs.evtTools.sound.playSound(runtimeScene, "error.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.RegisterCode.GDErrorObjects2.length ;i < len;++i) {
    gdjs.RegisterCode.GDErrorObjects2[i].getBehavior("Tween").addObjectPositionYTween2("Error", 980, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutExpo", ""), 0.5, false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDGoBackObjects1Objects = Hashtable.newFrom({"GoBack": gdjs.RegisterCode.GDGoBackObjects1});
gdjs.RegisterCode.asyncCallback13451724 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.RegisterCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Intro", false);
}
gdjs.RegisterCode.localVariables.length = 0;
}
gdjs.RegisterCode.idToCallbackMap.set(13451724, gdjs.RegisterCode.asyncCallback13451724);
gdjs.RegisterCode.eventsList19 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.RegisterCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.RegisterCode.asyncCallback13451724(runtimeScene, asyncObjectsList)), 13451724, asyncObjectsList);
}
}

}


};gdjs.RegisterCode.eventsList20 = function(runtimeScene) {

{


gdjs.RegisterCode.eventsList15(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Instructions"), gdjs.RegisterCode.GDInstructionsObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDInstructionsObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.RegisterCode.eventsList18(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GoBack"), gdjs.RegisterCode.GDGoBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RegisterCode.mapOfGDgdjs_9546RegisterCode_9546GDGoBackObjects1Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game1.wav", false, 100, 1);
}

{ //Subevents
gdjs.RegisterCode.eventsList19(runtimeScene);} //End of subevents
}

}


};gdjs.RegisterCode.eventsList21 = function(runtimeScene) {

{


gdjs.RegisterCode.eventsList0(runtimeScene);
}


{


gdjs.RegisterCode.eventsList2(runtimeScene);
}


{


gdjs.RegisterCode.eventsList7(runtimeScene);
}


{


gdjs.RegisterCode.eventsList8(runtimeScene);
}


{


gdjs.RegisterCode.eventsList20(runtimeScene);
}


};

gdjs.RegisterCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.RegisterCode.GDBackgroundObjects1.length = 0;
gdjs.RegisterCode.GDBackgroundObjects2.length = 0;
gdjs.RegisterCode.GDBackgroundObjects3.length = 0;
gdjs.RegisterCode.GDBackgroundObjects4.length = 0;
gdjs.RegisterCode.GDBackgroundObjects5.length = 0;
gdjs.RegisterCode.GDTitleObjects1.length = 0;
gdjs.RegisterCode.GDTitleObjects2.length = 0;
gdjs.RegisterCode.GDTitleObjects3.length = 0;
gdjs.RegisterCode.GDTitleObjects4.length = 0;
gdjs.RegisterCode.GDTitleObjects5.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects1.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects2.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects3.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects4.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects5.length = 0;
gdjs.RegisterCode.GDBackTitleObjects1.length = 0;
gdjs.RegisterCode.GDBackTitleObjects2.length = 0;
gdjs.RegisterCode.GDBackTitleObjects3.length = 0;
gdjs.RegisterCode.GDBackTitleObjects4.length = 0;
gdjs.RegisterCode.GDBackTitleObjects5.length = 0;
gdjs.RegisterCode.GDTreesBackObjects1.length = 0;
gdjs.RegisterCode.GDTreesBackObjects2.length = 0;
gdjs.RegisterCode.GDTreesBackObjects3.length = 0;
gdjs.RegisterCode.GDTreesBackObjects4.length = 0;
gdjs.RegisterCode.GDTreesBackObjects5.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects1.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects2.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects3.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects4.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects5.length = 0;
gdjs.RegisterCode.GDMalletObjects1.length = 0;
gdjs.RegisterCode.GDMalletObjects2.length = 0;
gdjs.RegisterCode.GDMalletObjects3.length = 0;
gdjs.RegisterCode.GDMalletObjects4.length = 0;
gdjs.RegisterCode.GDMalletObjects5.length = 0;
gdjs.RegisterCode.GDEffectObjects1.length = 0;
gdjs.RegisterCode.GDEffectObjects2.length = 0;
gdjs.RegisterCode.GDEffectObjects3.length = 0;
gdjs.RegisterCode.GDEffectObjects4.length = 0;
gdjs.RegisterCode.GDEffectObjects5.length = 0;
gdjs.RegisterCode.GDSnowObjects1.length = 0;
gdjs.RegisterCode.GDSnowObjects2.length = 0;
gdjs.RegisterCode.GDSnowObjects3.length = 0;
gdjs.RegisterCode.GDSnowObjects4.length = 0;
gdjs.RegisterCode.GDSnowObjects5.length = 0;
gdjs.RegisterCode.GDNewGameObjects1.length = 0;
gdjs.RegisterCode.GDNewGameObjects2.length = 0;
gdjs.RegisterCode.GDNewGameObjects3.length = 0;
gdjs.RegisterCode.GDNewGameObjects4.length = 0;
gdjs.RegisterCode.GDNewGameObjects5.length = 0;
gdjs.RegisterCode.GDPauseObjects1.length = 0;
gdjs.RegisterCode.GDPauseObjects2.length = 0;
gdjs.RegisterCode.GDPauseObjects3.length = 0;
gdjs.RegisterCode.GDPauseObjects4.length = 0;
gdjs.RegisterCode.GDPauseObjects5.length = 0;
gdjs.RegisterCode.GDOverlayObjects1.length = 0;
gdjs.RegisterCode.GDOverlayObjects2.length = 0;
gdjs.RegisterCode.GDOverlayObjects3.length = 0;
gdjs.RegisterCode.GDOverlayObjects4.length = 0;
gdjs.RegisterCode.GDOverlayObjects5.length = 0;
gdjs.RegisterCode.GDTitle2Objects1.length = 0;
gdjs.RegisterCode.GDTitle2Objects2.length = 0;
gdjs.RegisterCode.GDTitle2Objects3.length = 0;
gdjs.RegisterCode.GDTitle2Objects4.length = 0;
gdjs.RegisterCode.GDTitle2Objects5.length = 0;
gdjs.RegisterCode.GDRockObjects1.length = 0;
gdjs.RegisterCode.GDRockObjects2.length = 0;
gdjs.RegisterCode.GDRockObjects3.length = 0;
gdjs.RegisterCode.GDRockObjects4.length = 0;
gdjs.RegisterCode.GDRockObjects5.length = 0;
gdjs.RegisterCode.GDHighscoresObjects1.length = 0;
gdjs.RegisterCode.GDHighscoresObjects2.length = 0;
gdjs.RegisterCode.GDHighscoresObjects3.length = 0;
gdjs.RegisterCode.GDHighscoresObjects4.length = 0;
gdjs.RegisterCode.GDHighscoresObjects5.length = 0;
gdjs.RegisterCode.GDMountainObjects1.length = 0;
gdjs.RegisterCode.GDMountainObjects2.length = 0;
gdjs.RegisterCode.GDMountainObjects3.length = 0;
gdjs.RegisterCode.GDMountainObjects4.length = 0;
gdjs.RegisterCode.GDMountainObjects5.length = 0;
gdjs.RegisterCode.GDTitle4Objects1.length = 0;
gdjs.RegisterCode.GDTitle4Objects2.length = 0;
gdjs.RegisterCode.GDTitle4Objects3.length = 0;
gdjs.RegisterCode.GDTitle4Objects4.length = 0;
gdjs.RegisterCode.GDTitle4Objects5.length = 0;
gdjs.RegisterCode.GDInstructionsObjects1.length = 0;
gdjs.RegisterCode.GDInstructionsObjects2.length = 0;
gdjs.RegisterCode.GDInstructionsObjects3.length = 0;
gdjs.RegisterCode.GDInstructionsObjects4.length = 0;
gdjs.RegisterCode.GDInstructionsObjects5.length = 0;
gdjs.RegisterCode.GDInitialsObjects1.length = 0;
gdjs.RegisterCode.GDInitialsObjects2.length = 0;
gdjs.RegisterCode.GDInitialsObjects3.length = 0;
gdjs.RegisterCode.GDInitialsObjects4.length = 0;
gdjs.RegisterCode.GDInitialsObjects5.length = 0;
gdjs.RegisterCode.GDErrorObjects1.length = 0;
gdjs.RegisterCode.GDErrorObjects2.length = 0;
gdjs.RegisterCode.GDErrorObjects3.length = 0;
gdjs.RegisterCode.GDErrorObjects4.length = 0;
gdjs.RegisterCode.GDErrorObjects5.length = 0;
gdjs.RegisterCode.GDGoBackObjects1.length = 0;
gdjs.RegisterCode.GDGoBackObjects2.length = 0;
gdjs.RegisterCode.GDGoBackObjects3.length = 0;
gdjs.RegisterCode.GDGoBackObjects4.length = 0;
gdjs.RegisterCode.GDGoBackObjects5.length = 0;
gdjs.RegisterCode.GDLogoObjects1.length = 0;
gdjs.RegisterCode.GDLogoObjects2.length = 0;
gdjs.RegisterCode.GDLogoObjects3.length = 0;
gdjs.RegisterCode.GDLogoObjects4.length = 0;
gdjs.RegisterCode.GDLogoObjects5.length = 0;

gdjs.RegisterCode.eventsList21(runtimeScene);
gdjs.RegisterCode.GDBackgroundObjects1.length = 0;
gdjs.RegisterCode.GDBackgroundObjects2.length = 0;
gdjs.RegisterCode.GDBackgroundObjects3.length = 0;
gdjs.RegisterCode.GDBackgroundObjects4.length = 0;
gdjs.RegisterCode.GDBackgroundObjects5.length = 0;
gdjs.RegisterCode.GDTitleObjects1.length = 0;
gdjs.RegisterCode.GDTitleObjects2.length = 0;
gdjs.RegisterCode.GDTitleObjects3.length = 0;
gdjs.RegisterCode.GDTitleObjects4.length = 0;
gdjs.RegisterCode.GDTitleObjects5.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects1.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects2.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects3.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects4.length = 0;
gdjs.RegisterCode.GDButtonAudioObjects5.length = 0;
gdjs.RegisterCode.GDBackTitleObjects1.length = 0;
gdjs.RegisterCode.GDBackTitleObjects2.length = 0;
gdjs.RegisterCode.GDBackTitleObjects3.length = 0;
gdjs.RegisterCode.GDBackTitleObjects4.length = 0;
gdjs.RegisterCode.GDBackTitleObjects5.length = 0;
gdjs.RegisterCode.GDTreesBackObjects1.length = 0;
gdjs.RegisterCode.GDTreesBackObjects2.length = 0;
gdjs.RegisterCode.GDTreesBackObjects3.length = 0;
gdjs.RegisterCode.GDTreesBackObjects4.length = 0;
gdjs.RegisterCode.GDTreesBackObjects5.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects1.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects2.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects3.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects4.length = 0;
gdjs.RegisterCode.GDTreesFrontObjects5.length = 0;
gdjs.RegisterCode.GDMalletObjects1.length = 0;
gdjs.RegisterCode.GDMalletObjects2.length = 0;
gdjs.RegisterCode.GDMalletObjects3.length = 0;
gdjs.RegisterCode.GDMalletObjects4.length = 0;
gdjs.RegisterCode.GDMalletObjects5.length = 0;
gdjs.RegisterCode.GDEffectObjects1.length = 0;
gdjs.RegisterCode.GDEffectObjects2.length = 0;
gdjs.RegisterCode.GDEffectObjects3.length = 0;
gdjs.RegisterCode.GDEffectObjects4.length = 0;
gdjs.RegisterCode.GDEffectObjects5.length = 0;
gdjs.RegisterCode.GDSnowObjects1.length = 0;
gdjs.RegisterCode.GDSnowObjects2.length = 0;
gdjs.RegisterCode.GDSnowObjects3.length = 0;
gdjs.RegisterCode.GDSnowObjects4.length = 0;
gdjs.RegisterCode.GDSnowObjects5.length = 0;
gdjs.RegisterCode.GDNewGameObjects1.length = 0;
gdjs.RegisterCode.GDNewGameObjects2.length = 0;
gdjs.RegisterCode.GDNewGameObjects3.length = 0;
gdjs.RegisterCode.GDNewGameObjects4.length = 0;
gdjs.RegisterCode.GDNewGameObjects5.length = 0;
gdjs.RegisterCode.GDPauseObjects1.length = 0;
gdjs.RegisterCode.GDPauseObjects2.length = 0;
gdjs.RegisterCode.GDPauseObjects3.length = 0;
gdjs.RegisterCode.GDPauseObjects4.length = 0;
gdjs.RegisterCode.GDPauseObjects5.length = 0;
gdjs.RegisterCode.GDOverlayObjects1.length = 0;
gdjs.RegisterCode.GDOverlayObjects2.length = 0;
gdjs.RegisterCode.GDOverlayObjects3.length = 0;
gdjs.RegisterCode.GDOverlayObjects4.length = 0;
gdjs.RegisterCode.GDOverlayObjects5.length = 0;
gdjs.RegisterCode.GDTitle2Objects1.length = 0;
gdjs.RegisterCode.GDTitle2Objects2.length = 0;
gdjs.RegisterCode.GDTitle2Objects3.length = 0;
gdjs.RegisterCode.GDTitle2Objects4.length = 0;
gdjs.RegisterCode.GDTitle2Objects5.length = 0;
gdjs.RegisterCode.GDRockObjects1.length = 0;
gdjs.RegisterCode.GDRockObjects2.length = 0;
gdjs.RegisterCode.GDRockObjects3.length = 0;
gdjs.RegisterCode.GDRockObjects4.length = 0;
gdjs.RegisterCode.GDRockObjects5.length = 0;
gdjs.RegisterCode.GDHighscoresObjects1.length = 0;
gdjs.RegisterCode.GDHighscoresObjects2.length = 0;
gdjs.RegisterCode.GDHighscoresObjects3.length = 0;
gdjs.RegisterCode.GDHighscoresObjects4.length = 0;
gdjs.RegisterCode.GDHighscoresObjects5.length = 0;
gdjs.RegisterCode.GDMountainObjects1.length = 0;
gdjs.RegisterCode.GDMountainObjects2.length = 0;
gdjs.RegisterCode.GDMountainObjects3.length = 0;
gdjs.RegisterCode.GDMountainObjects4.length = 0;
gdjs.RegisterCode.GDMountainObjects5.length = 0;
gdjs.RegisterCode.GDTitle4Objects1.length = 0;
gdjs.RegisterCode.GDTitle4Objects2.length = 0;
gdjs.RegisterCode.GDTitle4Objects3.length = 0;
gdjs.RegisterCode.GDTitle4Objects4.length = 0;
gdjs.RegisterCode.GDTitle4Objects5.length = 0;
gdjs.RegisterCode.GDInstructionsObjects1.length = 0;
gdjs.RegisterCode.GDInstructionsObjects2.length = 0;
gdjs.RegisterCode.GDInstructionsObjects3.length = 0;
gdjs.RegisterCode.GDInstructionsObjects4.length = 0;
gdjs.RegisterCode.GDInstructionsObjects5.length = 0;
gdjs.RegisterCode.GDInitialsObjects1.length = 0;
gdjs.RegisterCode.GDInitialsObjects2.length = 0;
gdjs.RegisterCode.GDInitialsObjects3.length = 0;
gdjs.RegisterCode.GDInitialsObjects4.length = 0;
gdjs.RegisterCode.GDInitialsObjects5.length = 0;
gdjs.RegisterCode.GDErrorObjects1.length = 0;
gdjs.RegisterCode.GDErrorObjects2.length = 0;
gdjs.RegisterCode.GDErrorObjects3.length = 0;
gdjs.RegisterCode.GDErrorObjects4.length = 0;
gdjs.RegisterCode.GDErrorObjects5.length = 0;
gdjs.RegisterCode.GDGoBackObjects1.length = 0;
gdjs.RegisterCode.GDGoBackObjects2.length = 0;
gdjs.RegisterCode.GDGoBackObjects3.length = 0;
gdjs.RegisterCode.GDGoBackObjects4.length = 0;
gdjs.RegisterCode.GDGoBackObjects5.length = 0;
gdjs.RegisterCode.GDLogoObjects1.length = 0;
gdjs.RegisterCode.GDLogoObjects2.length = 0;
gdjs.RegisterCode.GDLogoObjects3.length = 0;
gdjs.RegisterCode.GDLogoObjects4.length = 0;
gdjs.RegisterCode.GDLogoObjects5.length = 0;


return;

}

gdjs['RegisterCode'] = gdjs.RegisterCode;
