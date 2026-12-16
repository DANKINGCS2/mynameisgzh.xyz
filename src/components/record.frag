varying vec2 disc;
uniform float phase;
void main(){
 float r=length(disc);
 float a=atan(disc.y,disc.x);
 float flare=pow(abs(cos(a+0.64+phase*.085)),14.);
 float grooves=sin(r*412.)*.03+sin(r*115.)*.024;
 vec3 prism=.52+.48*cos(vec3(.1,2.2,4.4)+r*8.+a*2.+phase*.2);
 vec3 base=vec3(.062,.075,.094)+grooves+.07*prism;
 gl_FragColor=vec4(base+flare*(.26+.42*prism)+.2*pow(abs(sin(a-.1)),22.),1.);
}
