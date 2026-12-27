/* Equity pré-flop EXATA 169x169 por enumeração completa (todos os boards de 5 cartas,
 * agrupados por isomorfismo de naipes). Compilar: gcc -O3 -march=native -fopenmp equity169.c -o equity169
 * Saída: 169 linhas x 169 colunas com a equity (vitória + empate/2) da linha contra a coluna.
 * Ordem das classes: matriz 13x13 linha a linha, A..2; acima da diagonal = suited, abaixo = offsuit. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
typedef uint64_t u64; typedef uint32_t u32;
/* carta = rank*4+suit, rank 0='2' .. 12='A' */
static int straightTop[8192];
static void init(){ for(int m=0;m<8192;m++){ int best=-1; for(int t=12;t>=4;t--){ int k=0x1F<<(t-4); if((m&k)==k){best=t;break;} } if(best<0 && (m&0x100F)==0x100F) best=3; straightTop[m]=best; } }
static inline int topn(int m,int n){ int r=0; for(int i=12;i>=0&&n;i--) if(m>>i&1){ r=r*13+i; n--; } while(n--) r*=13; return r; }
static int eval7(const int*c,int n){
  int cnt[13]={0},sm[4]={0},sc[4]={0},m=0;
  for(int i=0;i<n;i++){int r=c[i]>>2,s=c[i]&3;cnt[r]++;sm[s]|=1<<r;sc[s]++;m|=1<<r;}
  const int B=371293; /* 13^5 */
  int fl=-1; for(int s=0;s<4;s++) if(sc[s]>=5) fl=s;
  if(fl>=0){int t=straightTop[sm[fl]]; if(t>=0) return 8*B+t;}
  int q=-1,t1=-1,t2=-1,p1=-1,p2=-1;
  for(int r=12;r>=0;r--){ if(cnt[r]==4){if(q<0)q=r;} else if(cnt[r]==3){ if(t1<0)t1=r; else if(t2<0)t2=r; } else if(cnt[r]==2){ if(p1<0)p1=r; else if(p2<0)p2=r; } }
  if(q>=0) return 7*B+q*13+topn(m&~(1<<q),1);
  if(t1>=0&&(t2>=0||p1>=0)){ int p=t2>p1?t2:p1; return 6*B+t1*13+p; }
  if(fl>=0) return 5*B+topn(sm[fl],5);
  if(straightTop[m]>=0) return 4*B+straightTop[m];
  if(t1>=0) return 3*B+t1*169+topn(m&~(1<<t1),2);
  if(p2>=0) return 2*B+(p1*13+p2)*13+topn(m&~(1<<p1)&~(1<<p2),1);
  if(p1>=0) return B+p1*2197+topn(m&~(1<<p1),3);
  return topn(m,5);
}
static int cls(int a,int b){ int ra=a>>2,rb=b>>2; if(ra<rb){int t=ra;ra=rb;rb=t;} int i=12-ra,j=12-rb; if(ra==rb) return i*13+i; return ((a&3)==(b&3))? i*13+j : j*13+i; }
static int perms[24][4];
static int cmpi(const void*a,const void*b){return *(int*)a-*(int*)b;}
int main(){
  init(); int np=0; for(int a=0;a<4;a++)for(int b=0;b<4;b++)for(int c=0;c<4;c++)for(int d=0;d<4;d++) if(a!=b&&a!=c&&a!=d&&b!=c&&b!=d&&c!=d){perms[np][0]=a;perms[np][1]=b;perms[np][2]=c;perms[np][3]=d;np++;}
  int (*boards)[5]=malloc(140000*sizeof(int[5])); int*mult=malloc(140000*sizeof(int)); int nb=0; long tot=0;
  int b[5]; for(b[0]=0;b[0]<52;b[0]++)for(b[1]=b[0]+1;b[1]<52;b[1]++)for(b[2]=b[1]+1;b[2]<52;b[2]++)for(b[3]=b[2]+1;b[3]<52;b[3]++)for(b[4]=b[3]+1;b[4]<52;b[4]++){
    /* canônico = mínimo lexicográfico entre as 24 permutações de naipe */
    int same=0,ok=1; for(int p=0;p<24&&ok;p++){ int t[5]; for(int i=0;i<5;i++) t[i]=(b[i]&~3)|perms[p][b[i]&3]; qsort(t,5,sizeof(int),cmpi); int c=memcmp(t,b,0); c=0; for(int i=0;i<5;i++) if(t[i]!=b[i]){c=t[i]<b[i]?-1:1;break;} if(c<0) ok=0; else if(c==0) same++; }
    if(ok){ memcpy(boards[nb],b,sizeof b); mult[nb]=24/same; tot+=mult[nb]; nb++; }
  }
  fprintf(stderr,"boards canônicos %d, total %ld (esperado 2598960)\n",nb,tot);
  static u64 W[169][169],N[169][169];
  #pragma omp parallel
  { u64 (*w)[169]=calloc(169,sizeof(u64[169])),(*n)[169]=calloc(169,sizeof(u64[169]));
    #pragma omp for schedule(dynamic,64)
    for(int k=0;k<nb;k++){ int H=0; u64 mk[1081]; int v[1081],c[1081]; int used[52]={0}; for(int i=0;i<5;i++) used[boards[k][i]]=1;
      int cc[7]; memcpy(cc,boards[k],sizeof(int)*5);
      for(int x=0;x<52;x++) if(!used[x]) for(int y=x+1;y<52;y++) if(!used[y]){ cc[5]=x;cc[6]=y; v[H]=eval7(cc,7); c[H]=cls(x,y); mk[H]=1ULL<<x|1ULL<<y; H++; }
      for(int i=0;i<H;i++) for(int j=i+1;j<H;j++) if(!(mk[i]&mk[j])){ int s=v[i]>v[j]?2:(v[i]==v[j]?1:0); w[c[i]][c[j]]+=s*(u64)mult[k]; w[c[j]][c[i]]+=(2-s)*(u64)mult[k]; n[c[i]][c[j]]+=mult[k]; n[c[j]][c[i]]+=mult[k]; }
    }
    #pragma omp critical
    for(int i=0;i<169;i++)for(int j=0;j<169;j++){W[i][j]+=w[i][j];N[i][j]+=n[i][j];}
  }
  for(int i=0;i<169;i++){for(int j=0;j<169;j++) printf("%.8f%c",N[i][j]?W[i][j]/(2.0*N[i][j]):0.5,j==168?'\n':' ');}
}
