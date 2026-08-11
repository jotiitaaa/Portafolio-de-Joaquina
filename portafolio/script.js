const libro = document.getElementById("libro");


libro.addEventListener("click",(e)=>{


    if(e.target.closest(".tapa")){

        libro.classList.toggle("abierto");

    }


});





function mostrarPagina(pagina){


const contenido = document.getElementById("contenido");



if(pagina=="sobre"){


contenido.innerHTML=`

<h1>Acerca de mí</h1>

 <img src="img/jo.jpeg" class="foto-perfil">


<p>
Mi nombre es Joaquina Argüelles y estudio en el Colegio Provincial Dr. Ernesto Guevara. 
Actualmente estoy formándome como técnica en informática, estoy cursando mi último año.



</p>


<br>

<li onclick="volver()">Volver atrás</li>

`;

}



if(pagina=="estudios"){


contenido.innerHTML=`

<h1>Proyectos</h1>

<p>
• Portafolio interactivo<br>
• Página web de venta de guitarras<br>
• Proyectos con Arduino
</p>



<br>

<li onclick="volver()">⬅ Volver al índice</li>

`;

}



if(pagina=="proyectos"){


contenido.innerHTML=`

<h1>Cursos</h1>

<div class="curso">
    <h2>💻 HTML y CSS</h2>
    <p>• JavaScript<br>
• Introducción al desarrollo web<br>
• Programación orientada a objetos</p>
</div>

<div class="curso">
    <h2>🌐 Redes</h2>
    <p>• Introducción a redes informáticas<br>
    • Cisco Packet Tracer<br>
    • Configuración y diagnóstico de redes</p>
</div>

<div class="curso">
    <h2>🖥️ Hardware</h2>
     <p>• Mantenimiento preventivo de PC<br>
    • Armado y desarmado de computadoras<br>
    • Diagnóstico de fallas de hardware</p>
</div>

<div class="curso">
    <h2>🔐 Informática</h2>
     <p>• Seguridad informática<br>
    • Privacidad y seguridad digital<br>
    • Introducción a sistemas operativos</p>
</div>

<br>

<li onclick="volver()">⬅ Volver al índice</li>


`;

}



if(pagina=="cursos"){


contenido.innerHTML=`

<h1>Habilidades</h1>

<p>
Aquí agregaré cursos realizados
y certificaciones.
</p>

<br>

<li onclick="volver()">⬅ Volver al índice</li>

`;

}



if(pagina=="contacto"){


contenido.innerHTML=`

<h1>Contacto</h1>

<p>
Número:
<br>
<a href="TU_LINK_DE_LINKEDIN" target="_blank">
2964 60-2246           


</a>

</p>

<p>
Correo:
<br>
<a href="TU_LINK_DE_LINKEDIN" target="_blank">
joaqui.arguelles@gmail.com
</a>

</p>

<li onclick="volver()">⬅ Volver al índice</li>

`;

}

if(pagina=="formulario"){


contenido.innerHTML=`

<form>
 <div class="form-group row">
    <label for="inputPassword" class="col-sm-2 col-form-label">Email</label>
    <div class="col-sm-10">
      <input type="password" class="form-control" id="inputPassword" placeholder="">
    </div>
  </div>
  <div class="form-group row">
    <label for="inputPassword" class="col-sm-2 col-form-label">Contraseña</label>
    <div class="col-sm-10">
      <input type="password" class="form-control" id="inputPassword" placeholder="">
    </div>
  </div>
    <button type="submit" class="btn btn-primary">Submit</button>
</form>
`;

}

if(pagina=="cv"){


contenido.innerHTML=`

<h1>CV</h1>

<p>
LinkedIn:
<br>
<a href="TU_LINK_DE_LINKEDIN" target="_blank">
https://www.linkedin.com/in/joaquina-argüelles-b7495a368?utm_source=share_via&utm_content=
profile&utm_medium=member_android
</a>

</p>



<li onclick="volver()">⬅ Volver al índice</li>

`;

}



}





function volver(){

const contenido = document.getElementById("contenido");


contenido.innerHTML = `

<h1>ÍNDICE</h1>

<ul>

<li onclick="mostrarPagina('sobre')">Sobre mi ಄</li>

<li onclick="mostrarPagina('estudios')">Proyectos ಄</li>

<li onclick="mostrarPagina('proyectos')">Cursos ಄</li>

<li onclick="mostrarPagina('cursos')">Habilidades ಄</li>

<li onclick="mostrarPagina('cv')"> CV ಄</li>

<li onclick="mostrarPagina('contacto')">Mi contacto ಄</li>
<li onclick="mostrarPagina('formulario')">Formulario ಄</li>
<li onclick="cerrarLibro()">಄</li>


</ul>

`;

}
    function cerrarLibro(){

    const libro = document.getElementById("libro");

    libro.classList.remove("abierto");

}
