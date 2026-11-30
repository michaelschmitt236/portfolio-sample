'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';

export default function Globe(){
  const mountRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const mount=mountRef.current;
    if(!mount) return;

    const width=mount.clientWidth||430;
    const height=mount.clientHeight||430;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(35,width/height,0.1,100);
    camera.position.z=3.15;

    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    renderer.setSize(width,height);
    renderer.setClearColor(0x000000,0);
    mount.appendChild(renderer.domElement);

    const earthGroup=new THREE.Group();
    scene.add(earthGroup);

    const geometry=new THREE.SphereGeometry(1,64,64);
    const textureLoader=new THREE.TextureLoader();
    const earthTexture=textureLoader.load('/earth-blue-marble.jpg');
    earthTexture.colorSpace=THREE.SRGBColorSpace;

    const earthMaterial=new THREE.MeshStandardMaterial({
      map:earthTexture,
      roughness:0.82,
      metalness:0.05,
    });
    const earth=new THREE.Mesh(geometry,earthMaterial);
    earthGroup.add(earth);

    const atmosphere=new THREE.Mesh(
      new THREE.SphereGeometry(1.045,64,64),
      new THREE.MeshBasicMaterial({
        color:0x7ecfff,
        transparent:true,
        opacity:0.12,
        side:THREE.BackSide,
      })
    );
    earthGroup.add(atmosphere);

    const ambient=new THREE.AmbientLight(0xffffff,0.55);
    const key=new THREE.DirectionalLight(0xffffff,1.35);
    key.position.set(3.2,1.4,2.4);
    const fill=new THREE.DirectionalLight(0x88c8ff,0.35);
    fill.position.set(-2.5,-1,1.5);
    scene.add(ambient,key,fill);

    earthGroup.rotation.x=0.22;
    earthGroup.rotation.y=-0.4;

    let frame=0;
    let running=true;
    const animate=()=>{
      if(!running) return;
      frame=requestAnimationFrame(animate);
      earth.rotation.y+=0.0032;
      atmosphere.rotation.y+=0.0024;
      renderer.render(scene,camera);
    };
    animate();

    const onResize=()=>{
      if(!mount) return;
      const w=mount.clientWidth||430;
      const h=mount.clientHeight||430;
      camera.aspect=w/h;
      camera.updateProjectionMatrix();
      renderer.setSize(w,h);
    };
    window.addEventListener('resize',onResize);

    return ()=>{
      running=false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize',onResize);
      geometry.dispose();
      earthMaterial.dispose();
      earthTexture.dispose();
      atmosphere.geometry.dispose();
      (atmosphere.material as THREE.Material).dispose();
      renderer.dispose();
      if(renderer.domElement.parentNode===mount) mount.removeChild(renderer.domElement);
    };
  },[]);

  return (
    <div className="globe-stage" aria-hidden="true">
      <div className="globe-halo"/>
      <div className="globe-atmosphere"/>
      <div className="globe-orb">
        <div className="globe-canvas-wrap" ref={mountRef}/>
      </div>
    </div>
  );
}
