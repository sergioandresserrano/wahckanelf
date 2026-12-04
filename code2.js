gdjs.InstructionsCode = {};
gdjs.InstructionsCode.localVariables = [];
gdjs.InstructionsCode.idToCallbackMap = new Map();
gdjs.InstructionsCode.GDBackgroundObjects1= [];
gdjs.InstructionsCode.GDBackgroundObjects2= [];
gdjs.InstructionsCode.GDBackgroundObjects3= [];
gdjs.InstructionsCode.GDBackgroundObjects4= [];
gdjs.InstructionsCode.GDBackgroundObjects5= [];
gdjs.InstructionsCode.GDTitleObjects1= [];
gdjs.InstructionsCode.GDTitleObjects2= [];
gdjs.InstructionsCode.GDTitleObjects3= [];
gdjs.InstructionsCode.GDTitleObjects4= [];
gdjs.InstructionsCode.GDTitleObjects5= [];
gdjs.InstructionsCode.GDButtonAudioObjects1= [];
gdjs.InstructionsCode.GDButtonAudioObjects2= [];
gdjs.InstructionsCode.GDButtonAudioObjects3= [];
gdjs.InstructionsCode.GDButtonAudioObjects4= [];
gdjs.InstructionsCode.GDButtonAudioObjects5= [];
gdjs.InstructionsCode.GDBackTitleObjects1= [];
gdjs.InstructionsCode.GDBackTitleObjects2= [];
gdjs.InstructionsCode.GDBackTitleObjects3= [];
gdjs.InstructionsCode.GDBackTitleObjects4= [];
gdjs.InstructionsCode.GDBackTitleObjects5= [];
gdjs.InstructionsCode.GDTreesBackObjects1= [];
gdjs.InstructionsCode.GDTreesBackObjects2= [];
gdjs.InstructionsCode.GDTreesBackObjects3= [];
gdjs.InstructionsCode.GDTreesBackObjects4= [];
gdjs.InstructionsCode.GDTreesBackObjects5= [];
gdjs.InstructionsCode.GDTreesFrontObjects1= [];
gdjs.InstructionsCode.GDTreesFrontObjects2= [];
gdjs.InstructionsCode.GDTreesFrontObjects3= [];
gdjs.InstructionsCode.GDTreesFrontObjects4= [];
gdjs.InstructionsCode.GDTreesFrontObjects5= [];
gdjs.InstructionsCode.GDMalletObjects1= [];
gdjs.InstructionsCode.GDMalletObjects2= [];
gdjs.InstructionsCode.GDMalletObjects3= [];
gdjs.InstructionsCode.GDMalletObjects4= [];
gdjs.InstructionsCode.GDMalletObjects5= [];
gdjs.InstructionsCode.GDEffectObjects1= [];
gdjs.InstructionsCode.GDEffectObjects2= [];
gdjs.InstructionsCode.GDEffectObjects3= [];
gdjs.InstructionsCode.GDEffectObjects4= [];
gdjs.InstructionsCode.GDEffectObjects5= [];
gdjs.InstructionsCode.GDSnowObjects1= [];
gdjs.InstructionsCode.GDSnowObjects2= [];
gdjs.InstructionsCode.GDSnowObjects3= [];
gdjs.InstructionsCode.GDSnowObjects4= [];
gdjs.InstructionsCode.GDSnowObjects5= [];
gdjs.InstructionsCode.GDNewGameObjects1= [];
gdjs.InstructionsCode.GDNewGameObjects2= [];
gdjs.InstructionsCode.GDNewGameObjects3= [];
gdjs.InstructionsCode.GDNewGameObjects4= [];
gdjs.InstructionsCode.GDNewGameObjects5= [];
gdjs.InstructionsCode.GDPauseObjects1= [];
gdjs.InstructionsCode.GDPauseObjects2= [];
gdjs.InstructionsCode.GDPauseObjects3= [];
gdjs.InstructionsCode.GDPauseObjects4= [];
gdjs.InstructionsCode.GDPauseObjects5= [];
gdjs.InstructionsCode.GDOverlayObjects1= [];
gdjs.InstructionsCode.GDOverlayObjects2= [];
gdjs.InstructionsCode.GDOverlayObjects3= [];
gdjs.InstructionsCode.GDOverlayObjects4= [];
gdjs.InstructionsCode.GDOverlayObjects5= [];
gdjs.InstructionsCode.GDTitle2Objects1= [];
gdjs.InstructionsCode.GDTitle2Objects2= [];
gdjs.InstructionsCode.GDTitle2Objects3= [];
gdjs.InstructionsCode.GDTitle2Objects4= [];
gdjs.InstructionsCode.GDTitle2Objects5= [];
gdjs.InstructionsCode.GDRockObjects1= [];
gdjs.InstructionsCode.GDRockObjects2= [];
gdjs.InstructionsCode.GDRockObjects3= [];
gdjs.InstructionsCode.GDRockObjects4= [];
gdjs.InstructionsCode.GDRockObjects5= [];
gdjs.InstructionsCode.GDHighscoresObjects1= [];
gdjs.InstructionsCode.GDHighscoresObjects2= [];
gdjs.InstructionsCode.GDHighscoresObjects3= [];
gdjs.InstructionsCode.GDHighscoresObjects4= [];
gdjs.InstructionsCode.GDHighscoresObjects5= [];
gdjs.InstructionsCode.GDMountainObjects1= [];
gdjs.InstructionsCode.GDMountainObjects2= [];
gdjs.InstructionsCode.GDMountainObjects3= [];
gdjs.InstructionsCode.GDMountainObjects4= [];
gdjs.InstructionsCode.GDMountainObjects5= [];
gdjs.InstructionsCode.GDTitle3Objects1= [];
gdjs.InstructionsCode.GDTitle3Objects2= [];
gdjs.InstructionsCode.GDTitle3Objects3= [];
gdjs.InstructionsCode.GDTitle3Objects4= [];
gdjs.InstructionsCode.GDTitle3Objects5= [];
gdjs.InstructionsCode.GDPlayGameObjects1= [];
gdjs.InstructionsCode.GDPlayGameObjects2= [];
gdjs.InstructionsCode.GDPlayGameObjects3= [];
gdjs.InstructionsCode.GDPlayGameObjects4= [];
gdjs.InstructionsCode.GDPlayGameObjects5= [];
gdjs.InstructionsCode.GDBackTitle2Objects1= [];
gdjs.InstructionsCode.GDBackTitle2Objects2= [];
gdjs.InstructionsCode.GDBackTitle2Objects3= [];
gdjs.InstructionsCode.GDBackTitle2Objects4= [];
gdjs.InstructionsCode.GDBackTitle2Objects5= [];
gdjs.InstructionsCode.GDGoBackObjects1= [];
gdjs.InstructionsCode.GDGoBackObjects2= [];
gdjs.InstructionsCode.GDGoBackObjects3= [];
gdjs.InstructionsCode.GDGoBackObjects4= [];
gdjs.InstructionsCode.GDGoBackObjects5= [];
gdjs.InstructionsCode.GDLogoObjects1= [];
gdjs.InstructionsCode.GDLogoObjects2= [];
gdjs.InstructionsCode.GDLogoObjects3= [];
gdjs.InstructionsCode.GDLogoObjects4= [];
gdjs.InstructionsCode.GDLogoObjects5= [];


gdjs.InstructionsCode.eventsList0 = function(runtimeScene) {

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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Instructions", false);
}
}

}


};gdjs.InstructionsCode.asyncCallback13559516 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("PlayGame"), gdjs.InstructionsCode.GDPlayGameObjects2);
{for(var i = 0, len = gdjs.InstructionsCode.GDPlayGameObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDPlayGameObjects2[i].getBehavior("Tween").addObjectPositionXTween2("intro_ani_title", 960, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13559516, gdjs.InstructionsCode.asyncCallback13559516);
gdjs.InstructionsCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13559516(runtimeScene, asyncObjectsList)), 13559516, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.eventsList2 = function(runtimeScene) {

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
gdjs.copyArray(runtimeScene.getObjects("BackTitle2"), gdjs.InstructionsCode.GDBackTitle2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.InstructionsCode.GDMalletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Title3"), gdjs.InstructionsCode.GDTitle3Objects1);
{gdjs.evtTools.window.setWindowSize(runtimeScene, 1280, 720, false);
}
{gdjs.evtTools.window.centerWindow(runtimeScene);
}
{gdjs.evtTools.input.hideCursor(runtimeScene);
}
{for(var i = 0, len = gdjs.InstructionsCode.GDBackTitle2Objects1.length ;i < len;++i) {
    gdjs.InstructionsCode.GDBackTitle2Objects1[i].getBehavior("Physics2").setGravity(0, 20);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects1.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects1[i].setAngle(-20);
}
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", 1);
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", 1);
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", 1);
}
{for(var i = 0, len = gdjs.InstructionsCode.GDBackTitle2Objects1.length ;i < len;++i) {
    gdjs.InstructionsCode.GDBackTitle2Objects1[i].getBehavior("Tween").addObjectPositionYTween2("intro_ani_title", 600, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects1.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects1[i].getBehavior("Tween").addObjectPositionYTween2("intro_ani_title", 200, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.InstructionsCode.asyncCallback13563452 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Mallet"), gdjs.InstructionsCode.GDMalletObjects3);

{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects3[i].setAngle(-20);
}
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13563452, gdjs.InstructionsCode.asyncCallback13563452);
gdjs.InstructionsCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
for (const obj of gdjs.InstructionsCode.GDMalletObjects2) asyncObjectsList.addObject("Mallet", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13563452(runtimeScene, asyncObjectsList)), 13563452, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDEffectObjects2Objects = Hashtable.newFrom({"Effect": gdjs.InstructionsCode.GDEffectObjects2});
gdjs.InstructionsCode.asyncCallback13568924 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Title3"), gdjs.InstructionsCode.GDTitle3Objects4);

{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects4.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects4[i].returnVariable(gdjs.InstructionsCode.GDTitle3Objects4[i].getVariables().getFromIndex(0)).setNumber(0.4);
}
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13568924, gdjs.InstructionsCode.asyncCallback13568924);
gdjs.InstructionsCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
for (const obj of gdjs.InstructionsCode.GDTitle3Objects3) asyncObjectsList.addObject("Title3", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.8), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13568924(runtimeScene, asyncObjectsList)), 13568924, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.eventsList5 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(gdjs.InstructionsCode.GDEffectObjects2, gdjs.InstructionsCode.GDEffectObjects3);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDEffectObjects3.length;i<l;++i) {
    if ( gdjs.InstructionsCode.GDEffectObjects3[i].getBehavior("Scale").getScale() > 1.1 ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDEffectObjects3[k] = gdjs.InstructionsCode.GDEffectObjects3[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDEffectObjects3.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Title3"), gdjs.InstructionsCode.GDTitle3Objects3);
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
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects3[i].returnVariable(gdjs.InstructionsCode.GDTitle3Objects3[i].getVariables().getFromIndex(0)).setNumber(0.1);
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList4(runtimeScene);} //End of subevents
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

};gdjs.InstructionsCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.InstructionsCode.GDEffectObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDEffectObjects2Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), "Overlay");
}
{for(var i = 0, len = gdjs.InstructionsCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDEffectObjects2[i].getBehavior("Scale").setScale(gdjs.randomInRange(1, 1.2));
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDEffectObjects2[i].setAngle(gdjs.randomInRange(0, 360));
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.InstructionsCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Effect"), gdjs.InstructionsCode.GDEffectObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.InstructionsCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDEffectObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDEffectObjects2[i].setZOrder(90);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects2[i].setZOrder(100);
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
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.InstructionsCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects2[i].getBehavior("Animation").setAnimationName("b");
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects2[i].setAngle(0);
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Mallet"), gdjs.InstructionsCode.GDMalletObjects2);
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects2[i].getBehavior("Animation").setAnimationName("a");
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDMalletObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDMalletObjects2[i].setAngle(-20);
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
gdjs.InstructionsCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Effect"), gdjs.InstructionsCode.GDEffectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDEffectObjects1.length;i<l;++i) {
    if ( gdjs.InstructionsCode.GDEffectObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDEffectObjects1[k] = gdjs.InstructionsCode.GDEffectObjects1[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDEffectObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InstructionsCode.GDEffectObjects1 */
{for(var i = 0, len = gdjs.InstructionsCode.GDEffectObjects1.length ;i < len;++i) {
    gdjs.InstructionsCode.GDEffectObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.InstructionsCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Title3"), gdjs.InstructionsCode.GDTitle3Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDTitle3Objects2.length;i<l;++i) {
    if ( !(gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Tween").isPlaying("looped_big")) ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDTitle3Objects2[k] = gdjs.InstructionsCode.GDTitle3Objects2[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDTitle3Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13572180);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.InstructionsCode.GDTitle3Objects2 */
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Tween").addObjectScaleTween3("looped_small", (gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Scale").getScale()) - 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.InstructionsCode.GDTitle3Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Tween").addObjectAngleTween2("looped_angle1", 2, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.InstructionsCode.GDTitle3Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Title3"), gdjs.InstructionsCode.GDTitle3Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDTitle3Objects2.length;i<l;++i) {
    if ( !(gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Tween").isPlaying("looped_small")) ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDTitle3Objects2[k] = gdjs.InstructionsCode.GDTitle3Objects2[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDTitle3Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13574020);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.InstructionsCode.GDTitle3Objects2 */
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Tween").addObjectScaleTween3("looped_big", (gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Scale").getScale()) + 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.InstructionsCode.GDTitle3Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Tween").addObjectAngleTween2("looped_angle1", -2, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), gdjs.InstructionsCode.GDTitle3Objects2[i].getVariables().getFromIndex(0).getAsNumber(), false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.InstructionsCode.GDButtonAudioObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDButtonAudioObjects2.length;i<l;++i) {
    if ( !(gdjs.InstructionsCode.GDButtonAudioObjects2[i].getBehavior("Tween").isPlaying("looped_audio_big")) ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDButtonAudioObjects2[k] = gdjs.InstructionsCode.GDButtonAudioObjects2[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDButtonAudioObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13575756);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.InstructionsCode.GDButtonAudioObjects2 */
{for(var i = 0, len = gdjs.InstructionsCode.GDButtonAudioObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDButtonAudioObjects2[i].getBehavior("Tween").addObjectScaleTween3("looped_audio_small", (gdjs.InstructionsCode.GDButtonAudioObjects2[i].getBehavior("Scale").getScale()) - 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.2, false, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.InstructionsCode.GDButtonAudioObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDButtonAudioObjects1.length;i<l;++i) {
    if ( !(gdjs.InstructionsCode.GDButtonAudioObjects1[i].getBehavior("Tween").isPlaying("looped_audio_small")) ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDButtonAudioObjects1[k] = gdjs.InstructionsCode.GDButtonAudioObjects1[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDButtonAudioObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(13576284);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.InstructionsCode.GDButtonAudioObjects1 */
{for(var i = 0, len = gdjs.InstructionsCode.GDButtonAudioObjects1.length ;i < len;++i) {
    gdjs.InstructionsCode.GDButtonAudioObjects1[i].getBehavior("Tween").addObjectScaleTween3("looped_audio_big", (gdjs.InstructionsCode.GDButtonAudioObjects1[i].getBehavior("Scale").getScale()) + 0.03, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.2, false, false);
}
}
}

}


};gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDButtonAudioObjects3Objects = Hashtable.newFrom({"ButtonAudio": gdjs.InstructionsCode.GDButtonAudioObjects3});
gdjs.InstructionsCode.eventsList9 = function(runtimeScene) {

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


};gdjs.InstructionsCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) <= 35;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) + (4));
}
}

}


};gdjs.InstructionsCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.InstructionsCode.GDOverlayObjects3, gdjs.InstructionsCode.GDOverlayObjects4);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.InstructionsCode.GDOverlayObjects4.length;i<l;++i) {
    if ( gdjs.InstructionsCode.GDOverlayObjects4[i].getBehavior("Opacity").getOpacity() <= 210 ) {
        isConditionTrue_0 = true;
        gdjs.InstructionsCode.GDOverlayObjects4[k] = gdjs.InstructionsCode.GDOverlayObjects4[i];
        ++k;
    }
}
gdjs.InstructionsCode.GDOverlayObjects4.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.InstructionsCode.GDOverlayObjects4 */
{for(var i = 0, len = gdjs.InstructionsCode.GDOverlayObjects4.length ;i < len;++i) {
    gdjs.InstructionsCode.GDOverlayObjects4[i].getBehavior("Opacity").setOpacity(gdjs.InstructionsCode.GDOverlayObjects4[i].getBehavior("Opacity").getOpacity() + (5));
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


};gdjs.InstructionsCode.eventsList12 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) < 1;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.setMusicOnChannelPitch(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelPitch(runtimeScene, 1) + (0.8));
}
}

}


};gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDPauseObjects3Objects = Hashtable.newFrom({"Pause": gdjs.InstructionsCode.GDPauseObjects3});
gdjs.InstructionsCode.asyncCallback13589620 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(true);
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13589620, gdjs.InstructionsCode.asyncCallback13589620);
gdjs.InstructionsCode.eventsList13 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13589620(runtimeScene, asyncObjectsList)), 13589620, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDOverlayObjects2Objects = Hashtable.newFrom({"Overlay": gdjs.InstructionsCode.GDOverlayObjects2});
gdjs.InstructionsCode.asyncCallback13591004 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(false);
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13591004, gdjs.InstructionsCode.asyncCallback13591004);
gdjs.InstructionsCode.eventsList14 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13591004(runtimeScene, asyncObjectsList)), 13591004, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.eventsList15 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.InstructionsCode.GDButtonAudioObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDButtonAudioObjects3Objects, runtimeScene, true, false, true);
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
gdjs.InstructionsCode.eventsList9(runtimeScene);} //End of subevents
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
gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.InstructionsCode.GDButtonAudioObjects3);
{for(var i = 0, len = gdjs.InstructionsCode.GDButtonAudioObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDButtonAudioObjects3[i].getBehavior("Animation").setAnimationName("b");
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
gdjs.copyArray(runtimeScene.getObjects("ButtonAudio"), gdjs.InstructionsCode.GDButtonAudioObjects3);
{for(var i = 0, len = gdjs.InstructionsCode.GDButtonAudioObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDButtonAudioObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.InstructionsCode.GDOverlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title2"), gdjs.InstructionsCode.GDTitle2Objects3);
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Snow"), 0, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Objects"), 0, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Base Layer"), 0, 0.05));
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle2Objects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle2Objects3[i].getBehavior("Tween").addObjectPositionYTween2("Intro_Title2", 540, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.05, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDOverlayObjects3[i].setPosition(-100,-100);
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.InstructionsCode.GDOverlayObjects3);
gdjs.copyArray(runtimeScene.getObjects("Title2"), gdjs.InstructionsCode.GDTitle2Objects3);
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Snow", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Snow"), 1, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "Objects", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Objects"), 1, 0.05));
}
{gdjs.evtTools.camera.setLayerTimeScale(runtimeScene, "", gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getLayerTimeScale(runtimeScene, "Base Layer"), 1, 0.05));
}
{for(var i = 0, len = gdjs.InstructionsCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDOverlayObjects3[i].getBehavior("Opacity").setOpacity(gdjs.InstructionsCode.GDOverlayObjects3[i].getBehavior("Opacity").getOpacity() - (10));
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle2Objects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle2Objects3[i].getBehavior("Tween").addObjectPositionYTween2("Outro_Title2", -280, runtimeScene.getGame().getNamedEasingsManager().resolve("easeInOutSine", ""), 0.05, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDOverlayObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDOverlayObjects3[i].setPosition(-2000,-2000);
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList12(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.InstructionsCode.GDPauseObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDPauseObjects3Objects, runtimeScene, true, false, true);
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
gdjs.InstructionsCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Overlay"), gdjs.InstructionsCode.GDOverlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDOverlayObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game2.wav", false, 100, 1);
}

{ //Subevents
gdjs.InstructionsCode.eventsList14(runtimeScene);} //End of subevents
}

}


};gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDPlayGameObjects2Objects = Hashtable.newFrom({"PlayGame": gdjs.InstructionsCode.GDPlayGameObjects2});
gdjs.InstructionsCode.asyncCallback13595388 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13595388, gdjs.InstructionsCode.asyncCallback13595388);
gdjs.InstructionsCode.eventsList16 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13595388(runtimeScene, asyncObjectsList)), 13595388, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.asyncCallback13593980 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("PlayGame"), gdjs.InstructionsCode.GDPlayGameObjects3);

{for(var i = 0, len = gdjs.InstructionsCode.GDPlayGameObjects3.length ;i < len;++i) {
    gdjs.InstructionsCode.GDPlayGameObjects3[i].getBehavior("Animation").setAnimationName("a");
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList16(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13593980, gdjs.InstructionsCode.asyncCallback13593980);
gdjs.InstructionsCode.eventsList17 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
for (const obj of gdjs.InstructionsCode.GDPlayGameObjects2) asyncObjectsList.addObject("PlayGame", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13593980(runtimeScene, asyncObjectsList)), 13593980, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDGoBackObjects1Objects = Hashtable.newFrom({"GoBack": gdjs.InstructionsCode.GDGoBackObjects1});
gdjs.InstructionsCode.asyncCallback13596572 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Register", false);
}
gdjs.InstructionsCode.localVariables.length = 0;
}
gdjs.InstructionsCode.idToCallbackMap.set(13596572, gdjs.InstructionsCode.asyncCallback13596572);
gdjs.InstructionsCode.eventsList18 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.InstructionsCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.InstructionsCode.asyncCallback13596572(runtimeScene, asyncObjectsList)), 13596572, asyncObjectsList);
}
}

}


};gdjs.InstructionsCode.eventsList19 = function(runtimeScene) {

{


gdjs.InstructionsCode.eventsList15(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("PlayGame"), gdjs.InstructionsCode.GDPlayGameObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDPlayGameObjects2Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackTitle2"), gdjs.InstructionsCode.GDBackTitle2Objects2);
gdjs.copyArray(runtimeScene.getObjects("GoBack"), gdjs.InstructionsCode.GDGoBackObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pause"), gdjs.InstructionsCode.GDPauseObjects2);
/* Reuse gdjs.InstructionsCode.GDPlayGameObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.InstructionsCode.GDTitleObjects2);
gdjs.copyArray(runtimeScene.getObjects("Title3"), gdjs.InstructionsCode.GDTitle3Objects2);
{gdjs.evtTools.sound.playSound(runtimeScene, "woodblocks.wav", false, 100, gdjs.randomFloatInRange(0.5, 1));
}
{for(var i = 0, len = gdjs.InstructionsCode.GDBackTitle2Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDBackTitle2Objects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDPlayGameObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDPlayGameObjects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Physics2").setDynamic();
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitleObjects2[i].getBehavior("Physics2").applyAngularImpulse(200);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDBackTitle2Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDBackTitle2Objects2[i].getBehavior("Physics2").applyPolarImpulse(gdjs.randomInRange(-180, 180), gdjs.randomInRange(100, 300), 0, 0);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDPlayGameObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDPlayGameObjects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDTitle3Objects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDTitle3Objects2[i].getBehavior("Physics2").applyImpulseTowardPosition(10, 0, -1000, 0, 0);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDPauseObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDPauseObjects2[i].getBehavior("Tween").addObjectPositionYTween2("Gameover_Pause", -100, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDGoBackObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDGoBackObjects2[i].getBehavior("Tween").addObjectPositionYTween2("Gameover_Pause", -100, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.5, false);
}
}
{for(var i = 0, len = gdjs.InstructionsCode.GDPlayGameObjects2.length ;i < len;++i) {
    gdjs.InstructionsCode.GDPlayGameObjects2[i].getBehavior("Animation").setAnimationName("b");
}
}

{ //Subevents
gdjs.InstructionsCode.eventsList17(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GoBack"), gdjs.InstructionsCode.GDGoBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.InstructionsCode.mapOfGDgdjs_9546InstructionsCode_9546GDGoBackObjects1Objects, runtimeScene, true, false, true);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "game1.wav", false, 100, 1);
}

{ //Subevents
gdjs.InstructionsCode.eventsList18(runtimeScene);} //End of subevents
}

}


};gdjs.InstructionsCode.eventsList20 = function(runtimeScene) {

{


gdjs.InstructionsCode.eventsList0(runtimeScene);
}


{


gdjs.InstructionsCode.eventsList2(runtimeScene);
}


{


gdjs.InstructionsCode.eventsList7(runtimeScene);
}


{


gdjs.InstructionsCode.eventsList8(runtimeScene);
}


{


gdjs.InstructionsCode.eventsList19(runtimeScene);
}


};

gdjs.InstructionsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.InstructionsCode.GDBackgroundObjects1.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects2.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects3.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects4.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects5.length = 0;
gdjs.InstructionsCode.GDTitleObjects1.length = 0;
gdjs.InstructionsCode.GDTitleObjects2.length = 0;
gdjs.InstructionsCode.GDTitleObjects3.length = 0;
gdjs.InstructionsCode.GDTitleObjects4.length = 0;
gdjs.InstructionsCode.GDTitleObjects5.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects1.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects2.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects3.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects4.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects5.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects1.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects2.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects3.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects4.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects5.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects1.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects2.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects3.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects4.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects5.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects1.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects2.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects3.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects4.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects5.length = 0;
gdjs.InstructionsCode.GDMalletObjects1.length = 0;
gdjs.InstructionsCode.GDMalletObjects2.length = 0;
gdjs.InstructionsCode.GDMalletObjects3.length = 0;
gdjs.InstructionsCode.GDMalletObjects4.length = 0;
gdjs.InstructionsCode.GDMalletObjects5.length = 0;
gdjs.InstructionsCode.GDEffectObjects1.length = 0;
gdjs.InstructionsCode.GDEffectObjects2.length = 0;
gdjs.InstructionsCode.GDEffectObjects3.length = 0;
gdjs.InstructionsCode.GDEffectObjects4.length = 0;
gdjs.InstructionsCode.GDEffectObjects5.length = 0;
gdjs.InstructionsCode.GDSnowObjects1.length = 0;
gdjs.InstructionsCode.GDSnowObjects2.length = 0;
gdjs.InstructionsCode.GDSnowObjects3.length = 0;
gdjs.InstructionsCode.GDSnowObjects4.length = 0;
gdjs.InstructionsCode.GDSnowObjects5.length = 0;
gdjs.InstructionsCode.GDNewGameObjects1.length = 0;
gdjs.InstructionsCode.GDNewGameObjects2.length = 0;
gdjs.InstructionsCode.GDNewGameObjects3.length = 0;
gdjs.InstructionsCode.GDNewGameObjects4.length = 0;
gdjs.InstructionsCode.GDNewGameObjects5.length = 0;
gdjs.InstructionsCode.GDPauseObjects1.length = 0;
gdjs.InstructionsCode.GDPauseObjects2.length = 0;
gdjs.InstructionsCode.GDPauseObjects3.length = 0;
gdjs.InstructionsCode.GDPauseObjects4.length = 0;
gdjs.InstructionsCode.GDPauseObjects5.length = 0;
gdjs.InstructionsCode.GDOverlayObjects1.length = 0;
gdjs.InstructionsCode.GDOverlayObjects2.length = 0;
gdjs.InstructionsCode.GDOverlayObjects3.length = 0;
gdjs.InstructionsCode.GDOverlayObjects4.length = 0;
gdjs.InstructionsCode.GDOverlayObjects5.length = 0;
gdjs.InstructionsCode.GDTitle2Objects1.length = 0;
gdjs.InstructionsCode.GDTitle2Objects2.length = 0;
gdjs.InstructionsCode.GDTitle2Objects3.length = 0;
gdjs.InstructionsCode.GDTitle2Objects4.length = 0;
gdjs.InstructionsCode.GDTitle2Objects5.length = 0;
gdjs.InstructionsCode.GDRockObjects1.length = 0;
gdjs.InstructionsCode.GDRockObjects2.length = 0;
gdjs.InstructionsCode.GDRockObjects3.length = 0;
gdjs.InstructionsCode.GDRockObjects4.length = 0;
gdjs.InstructionsCode.GDRockObjects5.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects1.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects2.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects3.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects4.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects5.length = 0;
gdjs.InstructionsCode.GDMountainObjects1.length = 0;
gdjs.InstructionsCode.GDMountainObjects2.length = 0;
gdjs.InstructionsCode.GDMountainObjects3.length = 0;
gdjs.InstructionsCode.GDMountainObjects4.length = 0;
gdjs.InstructionsCode.GDMountainObjects5.length = 0;
gdjs.InstructionsCode.GDTitle3Objects1.length = 0;
gdjs.InstructionsCode.GDTitle3Objects2.length = 0;
gdjs.InstructionsCode.GDTitle3Objects3.length = 0;
gdjs.InstructionsCode.GDTitle3Objects4.length = 0;
gdjs.InstructionsCode.GDTitle3Objects5.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects1.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects2.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects3.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects4.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects5.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects1.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects2.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects3.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects4.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects5.length = 0;
gdjs.InstructionsCode.GDGoBackObjects1.length = 0;
gdjs.InstructionsCode.GDGoBackObjects2.length = 0;
gdjs.InstructionsCode.GDGoBackObjects3.length = 0;
gdjs.InstructionsCode.GDGoBackObjects4.length = 0;
gdjs.InstructionsCode.GDGoBackObjects5.length = 0;
gdjs.InstructionsCode.GDLogoObjects1.length = 0;
gdjs.InstructionsCode.GDLogoObjects2.length = 0;
gdjs.InstructionsCode.GDLogoObjects3.length = 0;
gdjs.InstructionsCode.GDLogoObjects4.length = 0;
gdjs.InstructionsCode.GDLogoObjects5.length = 0;

gdjs.InstructionsCode.eventsList20(runtimeScene);
gdjs.InstructionsCode.GDBackgroundObjects1.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects2.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects3.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects4.length = 0;
gdjs.InstructionsCode.GDBackgroundObjects5.length = 0;
gdjs.InstructionsCode.GDTitleObjects1.length = 0;
gdjs.InstructionsCode.GDTitleObjects2.length = 0;
gdjs.InstructionsCode.GDTitleObjects3.length = 0;
gdjs.InstructionsCode.GDTitleObjects4.length = 0;
gdjs.InstructionsCode.GDTitleObjects5.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects1.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects2.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects3.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects4.length = 0;
gdjs.InstructionsCode.GDButtonAudioObjects5.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects1.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects2.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects3.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects4.length = 0;
gdjs.InstructionsCode.GDBackTitleObjects5.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects1.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects2.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects3.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects4.length = 0;
gdjs.InstructionsCode.GDTreesBackObjects5.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects1.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects2.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects3.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects4.length = 0;
gdjs.InstructionsCode.GDTreesFrontObjects5.length = 0;
gdjs.InstructionsCode.GDMalletObjects1.length = 0;
gdjs.InstructionsCode.GDMalletObjects2.length = 0;
gdjs.InstructionsCode.GDMalletObjects3.length = 0;
gdjs.InstructionsCode.GDMalletObjects4.length = 0;
gdjs.InstructionsCode.GDMalletObjects5.length = 0;
gdjs.InstructionsCode.GDEffectObjects1.length = 0;
gdjs.InstructionsCode.GDEffectObjects2.length = 0;
gdjs.InstructionsCode.GDEffectObjects3.length = 0;
gdjs.InstructionsCode.GDEffectObjects4.length = 0;
gdjs.InstructionsCode.GDEffectObjects5.length = 0;
gdjs.InstructionsCode.GDSnowObjects1.length = 0;
gdjs.InstructionsCode.GDSnowObjects2.length = 0;
gdjs.InstructionsCode.GDSnowObjects3.length = 0;
gdjs.InstructionsCode.GDSnowObjects4.length = 0;
gdjs.InstructionsCode.GDSnowObjects5.length = 0;
gdjs.InstructionsCode.GDNewGameObjects1.length = 0;
gdjs.InstructionsCode.GDNewGameObjects2.length = 0;
gdjs.InstructionsCode.GDNewGameObjects3.length = 0;
gdjs.InstructionsCode.GDNewGameObjects4.length = 0;
gdjs.InstructionsCode.GDNewGameObjects5.length = 0;
gdjs.InstructionsCode.GDPauseObjects1.length = 0;
gdjs.InstructionsCode.GDPauseObjects2.length = 0;
gdjs.InstructionsCode.GDPauseObjects3.length = 0;
gdjs.InstructionsCode.GDPauseObjects4.length = 0;
gdjs.InstructionsCode.GDPauseObjects5.length = 0;
gdjs.InstructionsCode.GDOverlayObjects1.length = 0;
gdjs.InstructionsCode.GDOverlayObjects2.length = 0;
gdjs.InstructionsCode.GDOverlayObjects3.length = 0;
gdjs.InstructionsCode.GDOverlayObjects4.length = 0;
gdjs.InstructionsCode.GDOverlayObjects5.length = 0;
gdjs.InstructionsCode.GDTitle2Objects1.length = 0;
gdjs.InstructionsCode.GDTitle2Objects2.length = 0;
gdjs.InstructionsCode.GDTitle2Objects3.length = 0;
gdjs.InstructionsCode.GDTitle2Objects4.length = 0;
gdjs.InstructionsCode.GDTitle2Objects5.length = 0;
gdjs.InstructionsCode.GDRockObjects1.length = 0;
gdjs.InstructionsCode.GDRockObjects2.length = 0;
gdjs.InstructionsCode.GDRockObjects3.length = 0;
gdjs.InstructionsCode.GDRockObjects4.length = 0;
gdjs.InstructionsCode.GDRockObjects5.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects1.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects2.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects3.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects4.length = 0;
gdjs.InstructionsCode.GDHighscoresObjects5.length = 0;
gdjs.InstructionsCode.GDMountainObjects1.length = 0;
gdjs.InstructionsCode.GDMountainObjects2.length = 0;
gdjs.InstructionsCode.GDMountainObjects3.length = 0;
gdjs.InstructionsCode.GDMountainObjects4.length = 0;
gdjs.InstructionsCode.GDMountainObjects5.length = 0;
gdjs.InstructionsCode.GDTitle3Objects1.length = 0;
gdjs.InstructionsCode.GDTitle3Objects2.length = 0;
gdjs.InstructionsCode.GDTitle3Objects3.length = 0;
gdjs.InstructionsCode.GDTitle3Objects4.length = 0;
gdjs.InstructionsCode.GDTitle3Objects5.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects1.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects2.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects3.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects4.length = 0;
gdjs.InstructionsCode.GDPlayGameObjects5.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects1.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects2.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects3.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects4.length = 0;
gdjs.InstructionsCode.GDBackTitle2Objects5.length = 0;
gdjs.InstructionsCode.GDGoBackObjects1.length = 0;
gdjs.InstructionsCode.GDGoBackObjects2.length = 0;
gdjs.InstructionsCode.GDGoBackObjects3.length = 0;
gdjs.InstructionsCode.GDGoBackObjects4.length = 0;
gdjs.InstructionsCode.GDGoBackObjects5.length = 0;
gdjs.InstructionsCode.GDLogoObjects1.length = 0;
gdjs.InstructionsCode.GDLogoObjects2.length = 0;
gdjs.InstructionsCode.GDLogoObjects3.length = 0;
gdjs.InstructionsCode.GDLogoObjects4.length = 0;
gdjs.InstructionsCode.GDLogoObjects5.length = 0;


return;

}

gdjs['InstructionsCode'] = gdjs.InstructionsCode;
