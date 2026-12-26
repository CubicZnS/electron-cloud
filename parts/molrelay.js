// Dedicated single-file viewer. Reuse the Cube parser, molecule meshes and WebGL renderer.
const el = id => document.getElementById(id);
function resizeViewer(){
  const width = innerWidth, height = innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  composer?.setSize(width, height);
  cloud.uniforms.uScale.value = height * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  cloud.uniforms.uPixelRatio.value = renderer.getPixelRatio();
}
function drawViewer(time){
  if (window.__WEBGL_DEAD) return;
  controls.update();
  cloud.uniforms.uTime.value = time / 1000;
  if (composer) composer.render();
  else renderer.render(scene, camera);
  requestAnimationFrame(drawViewer);
}
function changeDisplay(){
  const mode = el("display").value;
  const surface = mode !== "cloud";
  if (surface && !isoGroup) applyCubeIsosurface(currentVolume);
  if (isoGroup) isoGroup.visible = surface;
  cloud.pts.visible = mode !== "iso";
  el("brightness").hidden = !cloud.pts.visible;
  el("threshold").hidden = el("opacity").hidden = !surface;
}
async function openMolRelayCube(file){
  const match = /^(density|(?:alpha_|beta_)?(homo|lumo))\.cube$/.exec(file.name);
  if (!match || currentVolume || file.size > CUBE_LIMITS.maxFileBytes) throw new Error("无效的 Cube 文件");
  const parsed = parseCubeText(await file.text(), {allowSigned:true});
  const orbital = Boolean(match[2]);
  if (orbital !== (parsed.fieldType.type === "orbital" || parsed.negVox / parsed.nVox > 0.2))
    throw new Error("Cube 数据类型与任务文件名不一致");
  const mode = orbital ? "orbital" : "density";
  currentVolume = buildCubeVolume(parsed, {mode});
  currentMol = buildCubeMolecule(currentVolume);
  buildMoleculeMeshes(currentMol);
  cubeMode = true;
  const quality = QUALITY[SETTINGS.quality];
  if (bloomPass) Object.assign(bloomPass,{strength:quality.bloom,radius:quality.radius,threshold:quality.threshold});
  cloud = createCloud(quality.count);
  const sample = sampleCloudCube(currentVolume, cloud.count, {emphasis:0});
  writeCloudSample(sample, cloud.count);
  setOrbitalRender(orbital);
  const bounds = new THREE.Box3();
  const point = new THREE.Vector3();
  for (let i=0; i<sample.pos.length; i+=3)
    bounds.expandByPoint(point.fromArray(sample.pos, i));
  const half = bounds.getSize(new THREE.Vector3()).multiplyScalar(0.5);
  const center = bounds.getCenter(new THREE.Vector3());
  controls.enabled = true;
  el("reset").onclick = () => {
    const extent = Math.max(half.x / camera.aspect, (half.y + half.z * 0.15) * 1.25);
    fitCameraToExtent(extent + 0.3);
    camera.position.add(center);
    controls.target.copy(center);
    controls.update();
  };
  el("field").textContent = orbital ? match[1].toUpperCase().replace("ALPHA_", "α ").replace("BETA_", "β ") : "电子密度";
  el("display").hidden = !orbital;
  el("cmapSel").hidden = orbital;
  if (orbital){
    el("low").textContent = "负相位";
    el("high").textContent = "正相位";
    el("cmapBar").style.background = "linear-gradient(90deg,#67baff,#243149 48%,#452933 52%,#ff9763)";
    el("display").onchange = changeDisplay;
    el("fraction").oninput = e => el("percent").textContent = e.target.value + "%";
    el("fraction").onchange = e => setIsoFraction(Number(e.target.value)/100,currentVolume);
    el("opacityValue").oninput = e => setIsoOpacity(Number(e.target.value));
  } else {
    el("low").textContent = "低";
    el("high").textContent = "高";
    for (const [key,map] of Object.entries(COLORMAPS)) el("cmapSel").add(new Option(map.name.split(" (")[0],key));
    setColormap(SETTINGS.colormap);
    el("cmapSel").onchange = e => setColormap(e.target.value);
  }
  el("alpha").value = SETTINGS.cloudAlpha;
  el("alpha").oninput = e => cloud.uniforms.uCloudAlpha.value = Number(e.target.value);
  resizeViewer();
  el("reset").click();
  window.addEventListener("resize", resizeViewer);
  renderer.domElement.addEventListener("webglcontextrestored", () => requestAnimationFrame(drawViewer));
  requestAnimationFrame(drawViewer);
  return mode;
}
window.__APP = {openMolRelayCube};
